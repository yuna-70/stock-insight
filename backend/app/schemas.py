"""
API 응답 모델 (API가 돌려주는 JSON의 모양을 정하는 곳)

라우터에 response_model로 연결하면
- /docs에 응답 모양과 칸마다 한글 설명이 보인다 (프론트엔드는 이걸 보고 화면을 만든다)
- 서비스가 돌려준 dict가 이 모양과 다르면 FastAPI가 에러를 내서 실수를 바로 알 수 있다

모델 하나 = JSON 객체 하나. 안쪽 객체는 따로 모델을 만들어 칸의 타입으로 쓴다.
(작은 것부터 만들고, 큰 것이 작은 것을 가져다 쓰는 순서)

숫자는 float로 내보낸다.
- DB 저장과 단위 계산은 Decimal로 끝냈고, API는 그 결과를 보여 주기만 한다
- Pydantic은 Decimal을 JSON에서 글자("1952532.00")로 내보내서, 화면에서 숫자로 다시 바꿔야 한다
- 값이 최대 수백만 억원에 소수 둘째 자리라, float로 보여 줘도 자릿수가 깨지지 않는다
"""

from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

# ── 정해진 값만 오는 칸 ────────────────────────────────
# Literal: 이 값들 중 하나만 허용. /docs에도 고를 수 있는 값 목록으로 보인다
DisclosureType = Literal["earnings", "plan", "shareholder_return", "other"]
Scope = Literal["당해실적", "누계실적"]

# 공시 유형 바꾸는 표 (#43)
# API의 type은 영어, DB의 type은 한글이라 서비스가 이 표로 바꾼다
# - 요청: EN_TO_KO로 SQL에 넣기 전에 한글로 / 응답: KO_TO_EN으로 DB 값을 영어로
# - 값은 DB와 한 글자도 달라선 안 된다 (다르면 SQL 결과 0건). tests/test_schemas.py가 검사
DISCLOSURE_TYPE_EN_TO_KO = {
    "earnings": "실적",
    "plan": "회사계획",
    "shareholder_return": "주주환원",
    "other": "기타",
}
# 위 표를 뒤집어서 만든다 (값을 두 번 쓰지 않아 한쪽만 고치는 실수를 막음)
DISCLOSURE_TYPE_KO_TO_EN = {ko: en for en, ko in DISCLOSURE_TYPE_EN_TO_KO.items()}


# ── 공시 상세 안의 작은 조각들 ─────────────────────────

class NumberRow(BaseModel):
    """실적 표의 한 줄 (항목 하나 × 당해/누계 하나). 돈은 억원, 증감률은 %"""

    # 모르는 키가 오면 버리지 말고 에러를 낸다.
    # 서비스가 아직 한글 키(당기, 전기대비_pct)를 주면, 숫자가 조용히 null이 되는 대신 바로 드러난다
    model_config = ConfigDict(extra="forbid")

    item: str = Field(description="항목 (매출액, 영업이익 등)")
    scope: Scope = Field(description="당해실적 또는 누계실적")
    unit: str = Field(description="금액 단위. 항상 억원 (증감률 칸은 %)")
    # 원문이 '-'(값 없음)면 None. 0과 뜻이 달라서 0으로 채우지 않는다
    current: float | None = Field(default=None, description="당기 금액")
    previous: float | None = Field(default=None, description="전기 금액")
    previous_change_pct: float | None = Field(default=None, description="전기대비 증감률(%). 음수면 감소")
    year_ago: float | None = Field(default=None, description="전년동기 금액")
    year_ago_change_pct: float | None = Field(default=None, description="전년동기대비 증감률(%). 음수면 감소")


class SummaryInfo(BaseModel):
    """요약을 언제 · 어떤 모델 · 어떤 프롬프트로 만들었는지 (버전별 비교·추적용)"""

    model: str = Field(description="요약을 만든 LLM 모델 이름")
    prompt_version: str = Field(description="프롬프트 버전 (v1, v2 ...)")
    created_at: datetime = Field(description="요약을 만든 시각")


# ── 목록과 상세가 함께 쓰는 칸 ────────────────────────

class DisclosureBase(BaseModel):
    """목록 한 줄과 상세가 똑같이 가진 칸. 두 모델이 이걸 물려받아 같은 칸을 두 번 쓰지 않는다"""

    rcept_no: str = Field(description="DART 접수번호 14자리", examples=["20261029800087"])
    rcept_dt: date = Field(description="접수일")
    report_nm: str = Field(description="공시 제목")
    type: DisclosureType = Field(description="공시 유형")
    dart_url: str = Field(description="DART 원문 링크")
    is_correction: bool = Field(description="제목에 [기재정정]이 있으면 true")


# ── 공시 상세 ─────────────────────────────────────────

class KeyMetric(BaseModel):
    """실적이 아닌 공시의 핵심 숫자 한 칸 (S-03 2열 KPI 카드)"""

    label: str = Field(description="항목 이름", examples=["1주당 배당금"])
    value: float = Field(description="숫자. 금액 총액은 억원, 1주당 금액은 원", examples=[4601])
    unit: str = Field(description="value의 단위 (원, 억원, %)", examples=["원"])
    sub_label: str | None = Field(default=None, description="보조 설명. 없으면 null", examples=["보통주 기준"])


class KeyFact(BaseModel):
    """실적이 아닌 공시의 일정·조건 한 줄 (S-03 Key-Value 목록)"""

    label: str = Field(description="항목 이름", examples=["배당 기준일"])
    value: str = Field(description="값. 날짜는 ISO 모양(2026-09-30), 표시 모양은 FE가 정함", examples=["2026-09-30"])

class DisclosureDetail(DisclosureBase):
    """GET /disclosures/{rcept_no} 응답"""

    corp_name: str = Field(description="회사명")
    numbers: list[NumberRow] = Field(description="실적 표. 실적이 아닌 공시는 빈 목록")
    summary: str | None = Field(default=None, description="상세 요약 3~4문장. 없거나 숫자 검증에 실패하면 null")
    # default_factory=list: 안 주면 그때그때 새 빈 리스트 (모든 응답이 리스트 하나를 같이 쓰지 않게)
    evidence: list[str] = Field(default_factory=list, description="요약에 쓴 숫자를 원문 그대로 옮긴 근거")
    summary_info: SummaryInfo | None = Field(default=None, description="요약을 만든 모델 · 프롬프트 버전 · 시각")
    disclaimer: str = Field(description="투자 권유가 아니라는 안내 문구")
    stock_code: str = Field(
        description="종목코드 6자리 (헤더의 종목을 누르면 종목 상세로 이동할 때 사용)",
        examples=["005930"],
    )
    headline: str | None = Field(
        default=None,
        description="요약 위에 보여 줄 결론 한 줄 (목록의 한 줄 요약과 같은 문장). 요약이 없으면 null",
        examples=["작년 같은 분기보다 매출액이 126.88% 늘었어요"],
    )
    ai_prompt: str = Field(
        description="젤리 추천 질문. 회사 이름이 들어 있어서 그대로 /ask의 question으로 보내면 됨 (공시 종류별 고정 문구)",
        examples=["삼성전자 이번 실적, 쉽게 설명해 줘"],
    )
    key_metrics: list[KeyMetric] = Field(
        default_factory=list,
        description="실적이 아닌 공시(배당 결정 등)의 핵심 숫자. 실적 공시나 값이 없으면 빈 목록",
    )
    key_facts: list[KeyFact] = Field(
        default_factory=list,
        description="실적이 아닌 공시의 일정·조건. 원문이 '-'인 항목은 넣지 않음. 없으면 빈 목록",
    )


# ── 공시 목록 ─────────────────────────────────────────

class Highlight(BaseModel):
    """목록 카드(홈, 종목 상세, 소식)에 보여줄 핵심 숫자 한 칸

    실적 공시: 매출·영업이익 → amount_eok + change_pct
    실적이 아닌 공시(배당 결정 등): 1주당 배당금·시가배당률 → value + unit
    BE는 DB 숫자만 꺼낸다 (LLM 사용 안 함, 결정 1)
    칩 글자(+17.4%, 79.1조, 4,601원)와 색은 FE가 formatHighlightMetric으로 만든다 (specs/DESIGN.md 6장)
    """

    label: str = Field(description="항목 이름", examples=["매출"])
    amount_eok: float | None = Field(default=None, description="실적 칩: 이번 분기 금액(억원). 원문이 '-'면 null")
    change_pct: float | None = Field(
        default=None,
        description="실적 칩: 작년 같은 분기 대비 증감률(%). 음수면 감소, 비교할 값이 없으면 null",
    )
    value: float | None = Field(
        default=None,
        description="실적이 아닌 칩의 숫자 (예: 1주당 배당금 4601, 시가배당률 1.7). 실적 칩은 null",
    )
    unit: str | None = Field(default=None, description="value의 단위 (원, %). 실적 칩은 null", examples=["원"])


class DisclosureItem(DisclosureBase):
    """목록 안의 공시 하나 (상세보다 칸이 적음)"""

    summary: str | None = Field(default=None, description="목록용 한 줄 요약. 아직 없으면 null")
    highlights: list[Highlight] = Field(
        default_factory=list,
        description="핵심 숫자 (매출액, 영업이익). 실적 공시만 있고, 아니면 빈 목록",
    )


class DisclosureList(BaseModel):
    """GET /stocks/{stock_code}/disclosures 응답"""

    stock_code: str = Field(description="종목코드 6자리", examples=["005930"])
    corp_name: str = Field(description="회사명")
    disclosures: list[DisclosureItem] = Field(description="최신순 공시 목록. 0건이면 빈 목록")
    has_more: bool = Field(description="limit보다 공시가 더 있으면 true (종목 상세 무한 스크롤에서 다음 페이지를 부를지 판단)")


# ── 지원 종목 ─────────────────────────────────────────

class StockItem(BaseModel):
    """공시를 모으고 있는 종목 하나"""

    stock_code: str = Field(description="종목코드 6자리", examples=["005930"])
    corp_name: str = Field(description="회사명")


class StockList(BaseModel):
    """GET /stocks 응답"""

    stocks: list[StockItem] = Field(description="공시를 모으고 있는 종목. 종목코드 순")


# ── 여러 종목의 최근 공시 (홈) ──────────────────────────

class RecentDisclosureItem(DisclosureItem):
    """최근 공시 목록의 한 줄. 여러 종목이 섞여 나오니까 어느 회사인지 칸이 더 있다"""

    corp_name: str = Field(description="회사명")
    stock_code: str = Field(description="종목코드 6자리")


class RecentDisclosureList(BaseModel):
    """GET /disclosures/recent 응답"""

    week_count: int = Field(description="최근 7일 공시 수")
    disclosures: list[RecentDisclosureItem] = Field(description="지원 종목 전체의 최근 공시. 최신순")
    has_more: bool = Field(description="limit보다 공시가 더 있으면 true (홈의 '더보기' 버튼 표시용)")


# ── /ask (S-04 젤리 채팅) ─────────────────────────────
# LLM이 채우는 초안(AskDraft)은 app/llm/ask_agent.py에 있고,
# 여기는 화면과 약속한 요청·응답 모양 (openapi.yaml #61과 같아야 한다)

# 정해진 값만 오는 칸
AskStatus = Literal["answered", "clarify", "refused", "unknown_company"]


class AskTurn(BaseModel):
    """이전 대화 한 줄"""

    role: Literal["user", "assistant"] = Field(description="user 또는 assistant")
    content: str = Field(description="그 줄의 말")


class AskSource(BaseModel):
    """답변의 근거 공시 한 건"""

    rcept_no: str = Field(description="근거 공시 접수번호")
    corp_name: str = Field(description="회사 이름")
    report_nm: str = Field(description="공시 제목")
    rcept_dt: date = Field(description="공시 날짜")


class AskRequest(BaseModel):
    """POST /ask 요청"""

    # 글자 칸은 앞뒤 공백을 지운 뒤 검사한다 ("   "는 빈 질문이 되어 422)
    model_config = ConfigDict(str_strip_whitespace=True)
    
    question: str = Field(min_length=1, max_length=300, description="사용자 질문 (앞뒤 공백 제거 후 1~300자)")
    history: list[AskTurn] = Field(
        default=[],
        description="이어서 묻기용 이전 대화. 서버는 최근 6줄(3번 주고받기)만 쓴다",
    )
    rcept_no: str | None = Field(
        default=None, pattern=r"^\d{14}$",
        description=(
            "공시 상세(S-03) 질문 버튼에서만 보냄 (14자리 숫자). 그 공시를 먼저 보고 답한다. "
            "가운데 젤리 버튼에서는 보내지 않음 (질문 글자만으로 답함)"
        ),
    )


class AskResponse(BaseModel):
    """POST /ask 응답"""

    status: AskStatus = Field(
        description="answered: 근거와 함께 답함 / clarify: 되물음 / refused: 사고팔기 판단 거절 / unknown_company: 지원하지 않는 회사",
    )
    answer: str = Field(description="쉬운 말 답변 (해요체, 줄바꿈 포함 가능)")
    sources: list[AskSource] = Field(description="답에 쓴 근거 공시. answered가 아니면 빈 목록일 수 있음")
    suggestions: list[str] = Field(description="이어서 누를 수 있는 추천 질문 (최대 3개, 없으면 빈 목록)")
    disclaimer: str = Field(description="투자 권유가 아니라는 안내 문구")