"""
LLM 요약 담당

공시의 숫자(코드가 파싱한 것)를 받아서 LLM이 해석한 요약을 돌려준다.
"숫자는 코드, 해석은 LLM" → LLM에게는 원문 대신 정확한 숫자만 주고,
LLM이 돌려준 숫자가 입력에 진짜 있는지 다시 코드로 검사한다.

흐름: build_message(입력 글자) → summarize(LLM 호출) → find_unknown_numbers(검증)

실행(테스트): python -m app.llm.summarizer   (backend/ 폴더에서)
"""

import asyncio
import os
import re
from decimal import ROUND_HALF_UP, Decimal

from dotenv import load_dotenv
from pydantic import BaseModel, Field, field_validator
from pydantic_ai import Agent

# ── 설정 ─────────────────────────────────────────────
load_dotenv()
LLM_MODEL = os.getenv("LLM_MODEL")
if not LLM_MODEL:
    raise RuntimeError(".env에서 LLM_MODEL을 찾을 수 없습니다.")

# 프롬프트(SYSTEM_PROMPT, 입력 모양)를 고치면 버전을 올린다
# → summaries.prompt_version에 저장해서 버전별로 요약을 비교·채점
# v4: 억원 금액을 FE 카드와 같은 조·억 글자로 입력 (#73)
PROMPT_VERSION = "v4"

# 글자에서 숫자 뽑기: 1,952,532 / 13.85 / -58.7 / 2026
# (마이너스 증감율도 같은 숫자로 보이도록 앞의 '-'까지 포함)
NUMBER_PATTERN = re.compile(r"-?\d[\d,]*(?:\.\d+)?")

# (numbers의 키, LLM에게 보여줄 이름, 단위)
# v3: 전기(지난 분기)는 빼고 작년 같은 분기와만 비교 (목록 칩과 기준을 맞춤)
#     LLM은 입력의 말을 따라 쓰니까 이름표를 처음부터 쉬운 말로
FIELDS = [
    ("current", "이번 분기", "억원"),
    ("year_ago", "작년 같은 분기", "억원"),
    ("year_ago_change_pct", "작년 같은 분기 대비", "%"),
]

SYSTEM_PROMPT = """
너는 한국 상장사 공시를 주식 초보자에게 쉽게 설명하는 분석가야.

[숫자 규칙]
- 입력으로 받은 숫자만 사용해. 입력에 없는 숫자를 만들지 마.
- 숫자는 입력에 적힌 그대로 써. 단위를 바꾸거나 직접 계산하지 마. ('2배'처럼 바꿔 말하거나 반올림하지도 마)
- '없음'인 값은 언급하지 마.

[쓰는 방법]
- 첫 문장에는 결론을 써. 무엇이 늘었는지 / 줄었는지 먼저 말해.
- 작년 같은 분기와 비교해.
- short_summary에도 '작년 같은 분기보다'를 꼭 넣어. 그래야 몇 %가 무엇보다 늘었는지 알 수 있어.
- short_summary의 숫자는 매출액의 작년 같은 분기 대비 %를 먼저 써. 매출액이 '없음'이면 영업이익으로. (목록 카드의 칩도 매출이 먼저라서)
- 금액 바로 뒤에 '늘었어요'·'줄었어요'를 붙이지 마. '○○억원 늘었어요'는 그 금액만큼 늘었다는 뜻으로 읽혀.
  금액은 '이번 분기 매출은 ○○억원이에요'처럼 따로 쓰고, 늘고 줄어든 건 %로 말해.
- 좋다·나쁘다 같은 평가는 하지 말고 늘었다/줄었다까지만 써.
- 당기·전기·전년동기 같은 말 대신 이번 분기, 작년 같은 분기처럼 쉬운 말로 써.
- 해요체로 써. (예: ~늘었어요, ~줄었어요)

[쓰지 말 것]
- 매수·매도 추천이나 주가 전망은 하지 마.
- '역대 최대'·'사상 최고'는 쓰지 마. 과거 전체 기록이 입력에 없어서 확인할 수 없어.
- '호실적'·'어닝 서프라이즈'는 쓰지 마. 시장 예상치가 입력에 없어서 확인할 수 없어.

- 한국어로 답해.
"""


# ── 출력 형식 ─────────────────────────────────────────
class DisclosureSummary(BaseModel):
    """LLM이 반드시 지켜야 할 요약 형식 (어기면 PydanticAI가 다시 시도)

    description = LLM에게 주는 안내문 / max_length·min_length = Pydantic이 실제로 검사하는 규칙
    """

    short_summary: str = Field(
        max_length=60,
                description="목록 화면용 60자 이내 해요체 한 문장. '작년 같은 분기보다'를 넣고, 무엇이 늘었는지/줄었는지와 가장 중요한 숫자 1개(매출액 우선) 포함",
    )
    summary: str = Field(
        description="상세 화면용 3~4문장, 해요체. 작년 같은 분기와 비교해서 무엇이 늘고 줄었는지",
    )
    evidence: list[str] = Field(
        min_length=1,  # 근거가 하나도 없는 요약은 받지 않음
        description="요약에 쓴 숫자를 입력에 적힌 그대로 옮겨 적은 목록. 입력에 없는 숫자는 쓰지 말 것",
    )

    """short_summary 끝의 마침표를 지운다 (목록 한 줄은 마침표 없이 통일. summary는 문장 수를 세야 해서 그대로)"""
    @field_validator("short_summary")
    @classmethod
    def strip_period(cls, value: str) -> str:
        return value.rstrip(".")


# ── 입력 만들기 ───────────────────────────────────────
def format_jo_eok(value) -> str:
    """억원 숫자를 FE 카드(formatKoreanWonFromEok)와 같은 글자로.
    예) 1952500 → '195조 2,500억원', 10000 → '1조원', 1046154.83 → '104조 6,154.8억원', 9180 → '9,180억원'
    """
    # 1. 부호 떼어 두기 (음수면 "-", 아니면 "") → 계산은 양수로
    sign = "-" if value < 0 else ""
    amount = abs(value)

    # 2. 소수 첫째 자리까지, FE toFixed(1)과 같게
    #    float의 실제 값 그대로 반올림 (str()을 거치면 1046154.85가 .9로 달라짐)
    amount = Decimal(float(amount)).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)

    # 3. 1조(10,000억) 미만이면 억원만
    if amount < 10000:
        return f"{sign}{_num(amount)}억원"

    # 4. 조와 억으로 나누기
    jo, eok = divmod(amount, 10000)

    # 5. 억이 0이면 '○조원'
    if eok == 0:
        return f"{sign}{_num(jo)}조원"
    return f"{sign}{_num(jo)}조 {_num(eok)}억원"


def _num(value) -> str:
    """숫자 → 쉼표 넣은 글자, 끝의 .0 지우기. 2500.0 → '2,500', 6154.8 → '6,154.8'"""
    text = f"{value:,}"
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    return text


def fmt(value, unit: str) -> str:
    """숫자 하나를 LLM이 읽을 글자로. None → '없음'
    억원 → FE 카드와 같은 조·억 글자 (1952500 → '195조 2,500억원', v4)
    % 등 → 쉼표 + 소수점 끝의 0 지우기 (782.50 → '782.5%')
    """
    # None이면 "없음" (숫자 처리보다 먼저)
    if value is None:
        return "없음"

    # 억원은 FE 카드와 같은 조·억 글자로 (v4, #73)
    if unit == "억원":
        return format_jo_eok(value)

    # 그 밖의 단위(%)는 쉼표 + 끝의 0 지우기
    text = f"{value:,}"
    if "." in text:
        text = text.rstrip("0").rstrip(".")
    return text + unit


def format_numbers(numbers: list[dict]) -> str:
    """group_numbers 결과(항목·구분당 한 줄)를 LLM이 읽을 글자로 바꾼다.

    매출액 / 당해실적: 이번 분기 195조 2,532억원, 작년 같은 분기 86조 617억원, 작년 같은 분기 대비 126.88%
    """
    lines = []
    for n in numbers:
        parts = [f"{label} {fmt(n.get(key), unit)}" for key, label, unit in FIELDS]
        lines.append(f"{n['item']} / {n['scope']}: " + ", ".join(parts))
    return "\n".join(lines)


def build_message(corp_name: str, report_nm: str, rcept_dt: str, numbers: list[dict]) -> str:
    """LLM에게 보낼 사용자 메시지. 검증할 때도 이 글자를 '정답지'로 쓴다."""
    return (
        f"회사: {corp_name}\n"
        f"공시: {report_nm}\n"
        f"접수일: {rcept_dt}\n"
        f"\n"
        f"[실적 숫자] (돈은 조·억원)\n"
        f"{format_numbers(numbers)}"
    )


# ── LLM 호출 ──────────────────────────────────────────
agent = Agent(
    model=LLM_MODEL,
    output_type=DisclosureSummary,  # 객체가 아니라 클래스(설계도)를 넘김
    system_prompt=SYSTEM_PROMPT,
)


async def summarize(message: str) -> DisclosureSummary:
    """만들어둔 메시지를 LLM에게 주고 정해진 형식의 요약을 받는다."""
    result = await agent.run(message)  # 먼저 실행(await)하고
    return result.output               # 그다음 결과를 꺼낸다 (await agent.run(...).output 은 안 됨)


# ── 검증 ──────────────────────────────────────────────
def extract_numbers(text: str) -> set[str]:
    # ★ 뽑은 숫자마다 앞의 "-"를 떼서 집합으로
    """글자 속 숫자를 전부 뽑아 집합으로. '1,952,532억원, 13.85%' → {'1,952,532', '13.85'}"""
    return {n.lstrip("-") for n in NUMBER_PATTERN.findall(text)}


def find_unknown_numbers(output: DisclosureSummary, message: str) -> list[str]:
    """요약에 나온 숫자 중 입력(message)에 없는 것을 돌려준다. 빈 리스트면 통과.

    - in(글자 일부 비교) 대신 집합으로 '정확히 같은 숫자'인지 본다
      ('1,952'는 '1,952,532' 안에 글자로는 있지만 다른 숫자 → 잡아냄)
    - evidence뿐 아니라 short_summary, summary 본문의 숫자도 검사한다
    """
    allowed = extract_numbers(message)

    used = set()
    for text in [output.short_summary, output.summary, *output.evidence]:
        used |= extract_numbers(text)  # |= : 집합 합치기

    return sorted(used - allowed)  # 집합 빼기: 요약에는 있는데 입력에는 없는 숫자


# ── 테스트: 직접 실행할 때만 ───────────────────────────
if __name__ == "__main__":
    sample = [
        {"item": "매출액", "scope": "당해실적", "unit": "억원",
         "current": 1952532, "previous": 1714995, "previous_change_pct": 13.85,
         "year_ago": 860617, "year_ago_change_pct": 126.88},
        {"item": "매출액", "scope": "누계실적", "unit": "억원",
         "current": 5006261, "previous": None, "previous_change_pct": None,
         "year_ago": 2397686, "year_ago_change_pct": 108.8},
    ]

    message = build_message("삼성전자", "연결재무제표기준영업(잠정)실적(공정공시)", "2026-10-29", sample)
    print("[입력]\n" + message)

    out = asyncio.run(summarize(message))
    print("\n[요약]", out.model_dump())
    print("[검증] 입력에 없는 숫자:", find_unknown_numbers(out, message))

    # 일부러 틀린 요약으로 검증이 잡아내는지 확인
    fake = DisclosureSummary(
        short_summary="매출 1,952억원",                    # 진짜 숫자의 일부만 (in이면 통과했을 것)
        summary="영업이익이 9,999,999억원으로 늘었습니다.",  # 본문에만 지어낸 숫자
        evidence=["당기 1,952,532억원"],                     # 근거는 진짜
    )
    print("[가짜 검증]", find_unknown_numbers(fake, message))