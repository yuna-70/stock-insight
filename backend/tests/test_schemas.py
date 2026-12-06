"""
schemas.py 테스트 (DB 없이)

공시 유형 바꾸는 표(DISCLOSURE_TYPE_EN_TO_KO, DISCLOSURE_TYPE_KO_TO_EN)가 맞는지 확인한다.
- API의 type은 영어, DB의 type은 한글이라 서비스가 이 표로 바꾼다 (#43)
- test_api.py는 서비스를 가짜로 바꿔서, 표에 오타가 있어도 통과한다
  → 표 자체는 여기서 따로 검사한다
- 표 값이 DB와 한 글자라도 다르면 SQL 결과가 0건이 된다 (예: '회사계획'을 '계획'으로 쓴 경우)

실행: pytest   (backend/ 폴더에서)
"""

from typing import get_args

from app.schemas import DISCLOSURE_TYPE_EN_TO_KO, DISCLOSURE_TYPE_KO_TO_EN, DisclosureType
from app.services.disclosure_service import V1_TYPES


def test_en_to_ko_keys_match_disclosure_type():
    """영어 → 한글 표의 키가 DisclosureType의 값과 같은지.

    DisclosureType에만 값을 추가하고 표에 빠뜨리면,
    API는 통과시키는데 서비스의 EN_TO_KO[type]에서 KeyError가 난다
    """
    assert set(get_args(DisclosureType)) == set(DISCLOSURE_TYPE_EN_TO_KO.keys())


def test_v1_types_are_in_ko_to_en():
    """V1_TYPES(type을 안 보냈을 때 기본값)의 한글 값이 모두 한글 → 영어 표에 있는지.

    없으면 type 없이 목록을 부를 때, 응답을 만드는 KO_TO_EN[row["type"]]에서 KeyError가 난다
    """
    assert set(V1_TYPES) <= set(DISCLOSURE_TYPE_KO_TO_EN.keys())  # <= : 왼쪽이 오른쪽 안에 다 들어 있다


def test_ko_to_en_has_same_size_as_en_to_ko():
    """뒤집은 표의 개수가 원래 표와 같은지.

    영어 → 한글 표에 같은 한글 값이 두 번 있으면(예: plan도 '실적'),
    뒤집을 때 키가 겹쳐 하나가 사라지고 개수가 줄어든다
    """
    assert len(DISCLOSURE_TYPE_EN_TO_KO) == len(DISCLOSURE_TYPE_KO_TO_EN)