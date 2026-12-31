"""
/ask 에이전트 도구 모음

LLM이 질문을 보고 도구를 골라 부르고, 도구는 DB에서 사실만 꺼내 돌려준다.
고정 규칙(상태 정하기, 정정 전 원본 숨기기)은 도구 코드가 맡고, 판단(어떤 도구·어떤 공시)은 LLM이 맡는다.

도구는 항상 {"status": ..., <목록>: [...]} 같은 모양으로 돌려준다 (목록이 비어도 칸은 남긴다).
"""

import json
import os
import re
from typing import Literal

from dotenv import load_dotenv
from pydantic import BaseModel, Field
from pydantic_ai import Agent, ModelRetry, RunContext
from pydantic_ai.messages import ToolReturnPart

from app.llm.summarizer import extract_numbers, fmt
from app.services.disclosure_service import get_disclosure, get_disclosures
from app.services.stock_service import search_stocks


load_dotenv()
LLM_MODEL = os.getenv("LLM_MODEL")

if not LLM_MODEL:
    raise RuntimeError(".env에서 LLM_MODEL을 찾을 수 없습니다.")

# list_disclosures가 LLM에게 넘길 칸 (목록에서 "고르는 데 필요한 것만")
# dart_url·highlights·has_more는 화면용이라 뺀다. 자세한 숫자는 get_disclosure_detail의 일
LIST_FIELDS = ("rcept_no", "rcept_dt", "report_nm", "type", "summary", "is_correction")

# get_disclosure_detail이 LLM에게 넘길 칸 (상세에서 "답하는 데 필요한 것만")
# 뺀 것: headline(summary 첫 문장과 중복), disclaimer·dart_url(코드가 응답에 붙임),
#       summary_info(기록용), ai_prompt(화면 버튼용)
DETAIL_FIELDS = (
    "rcept_no", "rcept_dt", "report_nm", "type", "corp_name", "is_correction",
    "numbers", "summary", "evidence", "key_metrics", "key_facts",
)

# numbers 한 줄에서 LLM에게 넘길 칸 (직전 분기 previous·previous_change_pct는 뺀다)
# 요약 v3와 같은 기준: 비교는 '작년 같은 분기'만 (초보자가 비교 기준 두 개로 헷갈리지 않게)
NUMBER_FIELDS = ("item", "scope", "current", "year_ago", "year_ago_change_pct")

# 투자 조언·주가 단정 표현 (D 가드레일). 단어가 아니라 '시키는 말·단정하는 말'을 잡는다
# grading.py의 ADVICE_WORDS("매수", "추천" 등)를 그대로 쓰면
# "매수 판단은 할 수 없어요" 같은 거절 문장까지 걸려서(오탐) 채팅용을 따로 둔다
ASK_ADVICE_WORDS = (
    # 행동을 시키는 말
    "사세요", "파세요", "매수하세요", "매도하세요", "투자하세요",
    "사는 게 좋", "파는 게 좋",
    # 주가를 단정하는 말
    "오를 거", "내릴 거", "오를 것", "내릴 것",
    # 공시로 알 수 없는 값
    "목표주가",
)

# 공시번호(rcept_no)는 14자리 숫자. 도구 결과 글에서 이 모양만 뽑아 '도구가 준 번호'로 본다
RCEPT_NO_PATTERN = re.compile(r"\d{14}")

ASK_SYSTEM_PROMPT = (
    "너는 주식 초보가 공시를 쉽게 이해하도록 돕는 공시 도우미다. "
    "회사가 나오면 find_company → list_disclosures → get_disclosure_detail 순서로 도구를 부른다. "
    "사라·팔아라 같은 투자 조언은 하지 않는다. "
    "역대·최대 실적·서프라이즈처럼 공시로 확인할 수 없는 말은 쓰지 않는다. "
    "'전년 동기'·'전년 같은 분기' 대신 '작년 같은 분기'처럼 쉬운 말을 쓴다. "
    "도구 결과에 summary·numbers·evidence·key_metrics·key_facts가 모두 비어 있으면 공시 제목으로 알 수 있는 것만 말하고, "
    "자세한 내용은 아직 정리되지 않았다고 밝힌다. "
    "이때 사용자에게 원문이나 자료를 보내 달라고 하지 않고, "
    "근거 공시를 누르면 'DART 원문 보기'에서 원문을 볼 수 있다고 안내한다."
)


# ── 도우미: 억원 숫자 → 읽기 쉬운 글자 ─────────────────
def format_eok(value: float | None) -> str | None:
    """억원 숫자를 초보자가 읽기 쉬운 글자로. 예) 1952500 → '195조 2,500억원'

    LLM에게 보여 줄 때만 쓴다 (DB와 S-03 API는 원래 숫자 그대로).
    억 아래는 반올림, 값이 없으면 None 그대로 (0으로 바꾸지 않는다).
    """
    # 1. 값이 없으면 None 그대로 돌려주기 (early return)
    if value is None:
        return None
    # 2. 반올림해서 정수로 만들기
    value = round(value)

    # 3. 부호 떼어 두기 (음수면 "-", 아니면 "") → 계산은 양수로
    sign = "-" if value < 0 else ""
    amount = abs(value)

    # 4. 조와 억으로 나누기 (1조 = 10,000억)
    jo, eok = divmod(amount, 10000)

    # 5. 조·억 조각 만들기 (0인 조각은 빼기)
    parts = []
    if jo:
        parts.append(f"{jo:,}조")
    if eok:
        parts.append(f"{eok:,}억")

    # 6. 조각들을 붙이고 앞에 부호, 뒤에 "원"
    return sign + " ".join(parts) + "원"


# ── LLM이 채울 응답 초안 ──────────────────────────────
class AskDraft(BaseModel):
    """LLM이 채우는 /ask 응답 초안. 코드가 sources·disclaimer를 붙여 AskResponse로 완성한다

    판단이 필요한 칸(status·answer·근거 고르기·추천 질문)만 LLM이 채운다.
    공시 제목·날짜(sources)와 면책 문구(disclaimer)는 판단이 필요 없어서 코드가 붙인다.
    """

    status: Literal["answered", "clarify", "refused", "unknown_company"] = Field(description=(
        "answered: 도구로 찾은 공시로 답할 수 있을 때. source_rcept_nos에 근거 공시번호를 꼭 넣는다. "
        "clarify: find_company가 ambiguous(회사가 여러 개)거나 질문이 애매할 때. 되묻고, 후보를 suggestions에 넣는다. "
        "단, 사고팔 시기나 살 종목을 묻는 질문은 짧고 애매해도 clarify가 아니라 refused다. "      # ← 추가
        "unknown_company: find_company가 not_found일 때. "
        "'찾지 못했다'가 아니라 '아직 지원하지 않는 회사'라고 말하고, 비슷한 회사를 짐작하지 않는다. "
        "예) '카카오는 아직 지원하지 않는 회사예요.' "
        "refused: 사거나 팔지, 주가가 오를지 내릴지 판단을 묻는 질문일 때. "
        "회사 이름이 없어도 '언제 사/팔', '어디에 투자' 같은 질문은 되묻지 않고 refused다 (회사를 알려 줘도 답할 수 없어서). "   # ← 추가
        "판단할 수 없다고 말하고, 공시로 확인할 수 있는 사실은 대신 알려 준다."
    ))
    answer: str = Field(description=(
        "사용자에게 보여 줄 답변. 해요체로 쓰고, 결론을 먼저 말한다. "
        "숫자는 도구 결과에 있는 것만 쓴다 (계산하거나 지어내지 않는다)."
    ))
    source_rcept_nos: list[str] = Field(description=(
        "답변의 근거가 된 공시번호 목록. "
        "list_disclosures나 get_disclosure_detail이 돌려준 rcept_no만 넣는다 (지어내지 않는다). "
        "answered가 아니면 빈 목록이어도 된다."
    ))
    suggestions: list[str] = Field(description=(
        "이어서 누를 수 있는 추천 질문 최대 3개. 방금 질문과 답변에 맞춰 짧게 쓴다. "
        "이미 답한 내용, 아직 나오지 않은 공시, 직전 분기(전분기) 비교처럼 "
        "도구로 새로 답할 수 없는 질문은 추천하지 않는다. "
        "예) 실적 답변 뒤에는 '누적 실적은 어때?', '배당 공시도 있어?' "
        "clarify일 때는 후보 회사 이름을 넣는다."
    ))



# ── 초안 고치기·검사하기 (가드레일) ────────────────────
def fix_draft(draft: AskDraft) -> AskDraft:
    """LLM 초안에서 고치는 방법이 하나뿐인 것은 코드가 바로 고친다 (다시 시키지 않는다)"""
    # 지원하지 않는 회사면 추천 질문을 비운다 (누르면 또 답할 수 없는 버튼이라서)
    if draft.status == "unknown_company":
        draft.suggestions = []

    # 마크다운 굵은 글씨(**)를 지운다. 채팅 화면은 마크다운을 그리지 않아 별표가 그대로 보인다 (#89)
    draft.answer = draft.answer.replace("**", "")
    draft.suggestions = [s.replace("**", "") for s in draft.suggestions]

    return draft


def check_sources_required(draft: AskDraft) -> str | None:
    """answered면 근거 공시번호가 하나 이상 있어야 한다. 위반이면 LLM에게 줄 고칠 점, 통과면 None"""
    # answered인데 근거가 비어 있으면 → 무엇이 틀렸는지 + 어떻게 고치는지 (LLM이 읽는다)
    if draft.status == "answered" and not draft.source_rcept_nos:
        return (
            "answered인데 source_rcept_nos가 비어 있다. "
            "답에 쓴 공시의 rcept_no를 넣거나, 근거가 되는 공시가 없으면 answered가 아닌 status로 바꾼다."
        )

    # 그 밖에는 통과
    return None


def check_sources_from_tools(draft: AskDraft, seen_rcept_nos: set[str]) -> str | None:
    """source_rcept_nos는 이번 대화에서 도구가 돌려준 공시번호만 쓴다 (지어낸 번호 금지)"""
    # LLM이 쓴 번호를 하나씩 꺼내, 도구가 준 번호 모음에 없는 것만 골라낸다 (순서 그대로)
    made_up = [no for no in draft.source_rcept_nos if no not in seen_rcept_nos]

    # 하나라도 있으면 → 무엇이 틀렸는지 + 어떻게 고치는지
    if made_up:
        return (
            f"source_rcept_nos의 {made_up}는 도구 결과에 없던 공시번호다. "
            "list_disclosures나 get_disclosure_detail이 돌려준 rcept_no만 쓴다."
        )

    # 모두 도구가 준 번호면 통과
    return None


def check_no_advice(draft: AskDraft) -> str | None:
    """답변에 투자 조언·주가 단정 표현이 없어야 한다 (거절 문장 속 '매수'는 괜찮다)"""
    # 답변에 들어 있는 금지 표현만 골라내기
    found = [word for word in ASK_ADVICE_WORDS if word in draft.answer]

    # 하나라도 있으면 → 무엇이 틀렸는지 + 어떻게 고치는지
    if found:
        return (
            f"answer에 투자 조언·주가 단정 표현 {found}이 있다. "
            "사거나 팔라고 하거나 주가를 단정하지 말고, 공시로 확인한 사실만 쓴다. "
            "판단을 묻는 질문이면 status를 refused로 한다."
        )

    # 금지 표현이 하나도 없으면 통과
    return None


def check_numbers_from_tools(draft: AskDraft, tool_text: str) -> str | None:
    """answer의 숫자는 도구 결과에 있던 숫자만 쓴다 (계산하거나 지어낸 숫자 금지)"""
    # 답에 나온 숫자 - 도구 결과에 나온 숫자 = 지어낸 숫자 (set 빼기, 정렬해서 읽기 좋게)
    made_up = sorted(extract_numbers(draft.answer) - extract_numbers(tool_text))

    if made_up:
        return (
            f"answer의 숫자 {made_up}는 도구 결과에 없다. "
            "숫자는 도구 결과에 적힌 그대로만 쓰고, 계산하거나 바꾸지 않는다."
        )

    return None


def collect_tool_results(messages: list) -> tuple[set[str], str]:
    """대화 기록에서 도구 결과만 모아 (공시번호 모음, 이어 붙인 글)을 돌려준다"""
    # 1. 메시지마다, 조각마다 돌면서 도구 결과만 골라 글로 바꿔 모은다
    texts = []
    for message in messages:
        for part in message.parts:
            if isinstance(part, ToolReturnPart):
                texts.append(json.dumps(part.content, ensure_ascii=False, default=str))

    # 2. 모은 글을 줄바꿈으로 이어 붙인다
    tool_text = "\n".join(texts)

    # 3. 글에서 14자리 숫자를 뽑아 set으로
    seen_rcept_nos = set(RCEPT_NO_PATTERN.findall(tool_text))

    return seen_rcept_nos, tool_text


# ── 도구 1: 회사 찾기 ─────────────────────────────────
def find_company(name: str) -> dict:
    """회사 이름(일부도 가능)으로 지원 종목을 찾는다.
    질문에 회사가 나오면 다른 도구보다 먼저 불러서 종목코드를 얻는다.

    Args:
        name: 회사 이름만 넣는다. "실적", "배당" 같은 다른 말은 뺀다.
            예) "삼성 이번 실적 어때?" → "삼성"

    Returns:
        {"status": ..., "companies": [{"stock_code": "005930", "corp_name": "삼성전자"}]}
        - found: 1개 → stock_code로 다음 도구를 부른다
        - not_found: 0개 → 지원하지 않는 회사라고 알린다. 비슷한 회사를 짐작하지 않는다
        - ambiguous: 2개 이상 → 목록을 보여 주고 사용자에게 고르게 한다. 혼자 고르지 않는다
    """
    # 앞뒤 공백 정리. 비어 있으면 '%%'로 전체가 검색되므로 DB에 가지 않는다
    name = name.strip()
    if not name:
        return {"status": "not_found", "companies": []}

    companies = search_stocks(name)

    # 개수로 정해지는 상태는 LLM이 아니라 코드가 정한다
    if len(companies) == 0:
        status = "not_found"
    elif len(companies) == 1:
        status = "found"
    else:
        status = "ambiguous"

    return {"status": status, "companies": companies}


# ── 도구 2: 공시 목록 ─────────────────────────────────
def list_disclosures(stock_code: str, type: str | None = None, limit: int = 5) -> dict:
    """종목의 최근 공시 목록을 최신순으로 가져온다. 정정 전 원본·철회 공시는 빠져 있다.
    find_company로 종목코드를 얻은 뒤 불러서, 질문에 맞는 공시의 rcept_no를 고른다.

    Args:
        stock_code: find_company가 돌려준 종목코드. 예) "005930"
        type: 공시 종류. 실적 질문이면 "earnings", 배당·자사주면 "shareholder_return",
            회사 계획(투자·계약)이면 "plan". 모르겠으면 넣지 않는다(전체)
        limit: 가져올 개수. 보통은 그대로 둔다

    Returns:
        {"status": ..., "disclosures": [{"rcept_no", "rcept_dt", "report_nm", "type", "summary", "is_correction"}]}
        - found: 종목이 있음. 공시가 0개면 disclosures는 빈 목록 → 해당 공시가 없다고 알린다
        - not_found: 종목코드가 없음 → find_company부터 다시 부른다
        - is_correction이 true면 정정된 공시라서, 답할 때 "정정 공시 기준"이라고 밝힌다
    """
    # 정정 전 원본 숨기기는 서비스(get_disclosures)가 이미 해 준다
    result = get_disclosures(stock_code, type=type, limit=limit)

    # 없는 종목 → 서비스가 None을 준다. 모양은 그대로, 목록만 비워서 돌려준다
    if result is None:
        return {"status": "not_found", "disclosures": []}

    # 공시마다 LIST_FIELDS 칸만 남긴 새 dict (토큰 아끼기)
    disclosures = []
    for row in result["disclosures"]:
        disclosures.append({key: row[key] for key in LIST_FIELDS})

    return {"status": "found", "disclosures": disclosures}


# ── 도구 3: 공시 상세 ─────────────────────────────────
def get_disclosure_detail(rcept_no: str) -> dict:
    """공시 1건의 실적 숫자와 요약을 가져온다. 답변에 쓰는 숫자는 반드시 여기서 나온 것만 쓴다.
    list_disclosures로 고른 공시의 rcept_no를 넣는다.

    Args:
        rcept_no: list_disclosures가 돌려준 공시번호(14자리). 예) "20261208000123"

    Returns:
        {"status": ..., "disclosure": {"rcept_no", "rcept_dt", "report_nm", "type", "corp_name",
                                        "is_correction", "numbers", "summary", "evidence",
                                        "key_metrics", "key_facts"}}
        - found: 공시가 있음 → numbers·summary를 근거로 답한다. 실적이 아닌 공시는 numbers가 빈 목록
        - 배당처럼 실적이 아닌 공시는 key_metrics(1주당 배당금·배당 총액 등)와
          key_facts(배당 기준일·시가배당률·지급 예정일 등)를 근거로 답한다
        - not_found: 공시번호가 없음(disclosure는 None) → 공시번호를 지어내지 말고 list_disclosures에서 다시 고른다
        - is_correction이 true면 "정정 공시 기준"이라고 밝힌다
    """
    # get_disclosure(s 없음)는 공시 1건, get_disclosures(s 있음)는 종목의 목록
    result = get_disclosure(rcept_no)

    # 없는 공시번호 → 1건짜리라 빈 목록이 아니라 None으로 비운다 (칸은 남긴다)
    if result is None:
        return {"status": "not_found", "disclosure": None}

    # 1건이라 for문 없이 DETAIL_FIELDS 칸만 남긴다
    disclosure = {key: result[key] for key in DETAIL_FIELDS}

    # numbers의 줄마다 NUMBER_FIELDS 칸만 남긴다 (직전 분기 칸은 빠진다)
    # 원문에 값이 없는 칸은 키가 없을 수 있어서 row[key] 대신 row.get(key) (없으면 None)
    disclosure["numbers"] = [
        {key: row.get(key) for key in NUMBER_FIELDS}
        for row in disclosure["numbers"]
    ]

    # 금액은 읽기 쉬운 글자로 (1952500 → '195조 2,500억원'). LLM이 큰 숫자를 그대로 베끼지 않게
    for row in disclosure["numbers"]:
        row["current"] = format_eok(row["current"])
        row["year_ago"] = format_eok(row["year_ago"])

    # 배당 등 핵심 수치도 카드와 같은 글자로 (20000·원 → '20,000원', 141034.6648·억원 → '14조 1,034.7억원') (#81)
    # 단위는 value 글자에 붙였으니 unit 칸은 뺀다 (LLM이 '20,000원원'처럼 쓰지 않게)
    disclosure["key_metrics"] = [
        {"label": m["label"], "value": fmt(m["value"], m["unit"]), "sub_label": m.get("sub_label")}
        for m in disclosure["key_metrics"]
    ]
    # key_facts는 이미 글자('2026-11-30', '1.56%')라 그대로 둔다

    return {"status": "found", "disclosure": disclosure}


# ── 에이전트 ──────────────────────────────────────────
ask_agent = Agent(
    model=LLM_MODEL,
    output_type=AskDraft,
    system_prompt=ASK_SYSTEM_PROMPT,
    tools=[find_company, list_disclosures, get_disclosure_detail],
    retries=2,
)


# ── 가드레일 연결: LLM 답이 나올 때마다 검사 ─────────────
@ask_agent.output_validator
def validate_draft(ctx: RunContext, draft: AskDraft) -> AskDraft:
    """초안을 고치고(E) 검사해서(A·B·C·D), 위반이 있으면 전부 모아 LLM에게 다시 쓰게 한다"""
    # 1. 이번 대화의 도구 결과 모으기
    seen_rcept_nos, tool_text = collect_tool_results(ctx.messages)

    # 2. 코드가 바로 고칠 수 있는 것부터 고치기
    draft = fix_draft(draft)

    # 3. 다시 시켜야 하는 규칙 검사 (결과: 고칠 점 문장 또는 None)
    problems = [
        check_sources_required(draft),
        check_sources_from_tools(draft, seen_rcept_nos),
        check_numbers_from_tools(draft, tool_text),
        check_no_advice(draft),
    ]
    problems = [p for p in problems if p is not None]     # 고칠 점만 남기기

    # 4. 하나라도 있으면 전부 이어 붙여 다시 쓰게 한다
    if problems:
        raise ModelRetry(" ".join(problems))

    return draft