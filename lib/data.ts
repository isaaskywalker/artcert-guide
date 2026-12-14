// 예술활동증명 기준 데이터
// 조사 기준: 2026년 12월, 한국예술인복지재단(kawf.kr, kawfartist.kr) 공개 안내 자료.
// verified: false 인 항목은 공식 원문에서 수치를 확정하지 못한 항목이다. 화면에 "확인 필요"로 표시한다.

export type Role = {
  id: string;
  name: string;
  criteria: string[];
  verified: boolean;
};

export type Field = {
  id: string;
  name: string;
  group: string;
  period: string; // 공개발표 실적 산정 기간
  roles: Role[];
  evidence: string[]; // 분야별 실적 증빙 자료
  notes: string[];
};

export type Job = {
  label: string;
  keywords: string[];
  fieldId: string;
  roleId: string;
  note?: string;
};

const UNVERIFIED = "재단 분야별 기준 표에서 정확한 횟수와 기간을 확인하세요.";

export const FIELDS: Field[] = [
  {
    id: "literature",
    name: "문학",
    group: "문학",
    period: "최근 5년",
    roles: [
      {
        id: "poet",
        name: "시인·수필가",
        criteria: ["5편 이상의 시(동시, 시조 포함) 또는 수필 발표", "또는 문학 작품집 1권 이상"],
        verified: true,
      },
      {
        id: "novelist",
        name: "소설가",
        criteria: [
          "장편 1편 이상 또는 단편 3편 이상 발표",
          "또는 문학 작품집 1권 이상",
          "웹소설은 100화 이상 유료 연재하거나 완결하면 '5년 동안 1편'으로 인정",
        ],
        verified: true,
      },
      {
        id: "playwright",
        name: "희곡작가",
        criteria: ["1편 이상의 희곡 발표", "또는 문학 작품집 1권 이상"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표", "또는 문학 작품집 1권 이상"],
        verified: true,
      },
    ],
    evidence: [
      "출판물 표지",
      "목차",
      "발행정보면 (발행처, 발행일, ISBN 또는 ISSN)",
      "작품 수록면 (시는 3편 이상의 수록면)",
      "웹소설은 연재 플랫폼 화면 캡처 (작품명, 필명, 회차, 유료 여부, 연재일)와 연재 계약서",
    ],
    notes: ["공동 저자 단행본은 저자 수에 따라 n분의 1로 계산돼요."],
  },
  {
    id: "fine-art",
    name: "미술 (일반미술)",
    group: "미술",
    period: "최근 5년",
    roles: [
      {
        id: "artist",
        name: "작가",
        criteria: ["개인전 1회 이상", "또는 단체전 5회 이상", "공동 창작품은 n분의 1로 계산돼요."],
        verified: true,
      },
      {
        id: "planner",
        name: "기획·기술지원 (큐레이터 등)",
        criteria: ["3회 이상 전시 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["5편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
      {
        id: "book",
        name: "단행본 (삽화 포함)",
        criteria: ["5편 이상 또는 1권 이상의 단행본 발표 (삽화 포함)"],
        verified: true,
      },
    ],
    evidence: [
      "전시 포스터, 도록 내지와 외지, 리플릿 앞면과 뒷면 (사진 또는 스캔)",
      "전시명, 기간, 장소, 주최와 주관, 신청자 이름, 역할이 보여야 함",
      "전시 전경 사진 (일반미술 필수)",
      "개인전은 전시 규모를 보여주는 추가 자료",
      "단행본은 표지, 목차, 발행정보면(발행처, 발행일, ISBN), 작품 수록면",
    ],
    notes: ["신청일 기준으로 이미 끝난 전시만 실적으로 인정돼요."],
  },
  {
    id: "design-craft",
    name: "미술 (디자인/공예)",
    group: "미술",
    period: "최근 5년",
    roles: [
      {
        id: "artist",
        name: "작가",
        criteria: ["개인전 1회 이상", "또는 단체전 5회 이상", "공동 창작품은 n분의 1로 계산돼요."],
        verified: true,
      },
      {
        id: "planner",
        name: "기획·기술지원 (큐레이터 등)",
        criteria: ["3회 이상 전시 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["5편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
      {
        id: "book",
        name: "단행본 (삽화 포함)",
        criteria: ["5편 이상 또는 1권 이상의 단행본 발표 (삽화 포함)"],
        verified: true,
      },
    ],
    evidence: [
      "전시 포스터, 도록 내지와 외지, 리플릿 앞면과 뒷면 (사진 또는 스캔)",
      "전시명, 기간, 장소, 주최와 주관, 신청자 이름, 역할이 보여야 함",
      "단행본은 표지, 목차, 발행정보면(발행처, 발행일, ISBN), 작품 수록면",
    ],
    notes: ["상업 디자인 납품만으로는 실적이 되지 않을 수 있어요. 전시나 공개 발표 실적을 기준으로 준비하세요."],
  },
  {
    id: "traditional-art",
    name: "미술 (전통미술)",
    group: "미술",
    period: "최근 5년",
    roles: [
      {
        id: "artist",
        name: "작가",
        criteria: ["개인전 1회 이상", "또는 단체전 5회 이상", "공동 창작품은 n분의 1로 계산돼요."],
        verified: true,
      },
      {
        id: "planner",
        name: "기획·기술지원 (큐레이터 등)",
        criteria: ["3회 이상 전시 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["5편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
      {
        id: "book",
        name: "단행본 (삽화 포함)",
        criteria: ["5편 이상 또는 1권 이상의 단행본 발표 (삽화 포함)"],
        verified: true,
      },
    ],
    evidence: [
      "전시 포스터, 도록 내지와 외지, 리플릿 앞면과 뒷면 (사진 또는 스캔)",
      "전시명, 기간, 장소, 주최와 주관, 신청자 이름, 역할이 보여야 함",
      "단행본은 표지, 목차, 발행정보면(발행처, 발행일, ISBN), 작품 수록면",
    ],
    notes: [],
  },
  {
    id: "photo",
    name: "사진",
    group: "사진",
    period: "최근 5년",
    roles: [
      {
        id: "artist",
        name: "작가",
        criteria: ["개인전 1회 이상", "또는 단체전 5회 이상", "공동 창작품은 n분의 1로 계산돼요."],
        verified: true,
      },
      {
        id: "planner",
        name: "기획·기술지원",
        criteria: ["3회 이상 전시 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["5편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
      {
        id: "book",
        name: "단행본 (삽화 포함)",
        criteria: ["5편 이상 또는 1권 이상의 단행본 발표 (삽화 포함)"],
        verified: true,
      },
    ],
    evidence: [
      "전시 포스터, 도록 내지와 외지, 리플릿 앞면과 뒷면 (사진 또는 스캔)",
      "전시명, 기간, 장소, 주최와 주관, 신청자 이름, 역할이 보여야 함",
      "매체 발표는 발행정보면과 작품 수록면",
      "단행본은 표지, 목차, 발행정보면(발행처, 발행일, ISBN), 작품 수록면",
    ],
    notes: [],
  },
  {
    id: "architecture",
    name: "건축",
    group: "건축",
    period: "최근 5년",
    roles: [
      {
        id: "artist",
        name: "작가",
        criteria: ["개인전 1회 이상", "또는 단체전 5회 이상", "공동 창작품은 n분의 1로 계산돼요."],
        verified: true,
      },
      {
        id: "planner",
        name: "기획·기술지원",
        criteria: ["3회 이상 전시 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["5편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
      {
        id: "book",
        name: "단행본 (삽화 포함)",
        criteria: ["5편 이상 또는 1권 이상의 단행본 발표 (삽화 포함)"],
        verified: true,
      },
    ],
    evidence: [
      "전시 포스터, 도록 내지와 외지, 리플릿 앞면과 뒷면 (사진 또는 스캔)",
      "전시명, 기간, 장소, 주최와 주관, 신청자 이름, 역할이 보여야 함",
      "매체 발표는 발행정보면과 작품 수록면",
      "단행본은 표지, 목차, 발행정보면(발행처, 발행일, ISBN), 작품 수록면",
    ],
    notes: [],
  },
  {
    id: "classical-music",
    name: "음악 (일반음악)",
    group: "음악",
    period: "최근 5년",
    roles: [
      {
        id: "participant",
        name: "공연 참여자 (연주, 성악 등)",
        criteria: ["3편 이상의 음악 공연 참여"],
        verified: true,
      },
      {
        id: "conductor",
        name: "지휘자",
        criteria: ["3편 이상의 음악 공연 지휘"],
        verified: true,
      },
      {
        id: "stage-staff",
        name: "공연 기획·기술지원",
        criteria: ["3편 이상의 음악 공연 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "performer",
        name: "음원 실연자 (가창, 연주)",
        criteria: ["3곡 이상의 음원에 가창 또는 연주로 참여"],
        verified: true,
      },
      {
        id: "composer",
        name: "작사·작곡가",
        criteria: ["3곡 이상의 음원 작사 또는 작곡"],
        verified: true,
      },
      {
        id: "staff",
        name: "음원 기획·기술지원",
        criteria: ["3장 이상의 앨범 기획 또는 기술지원 참여", "1장은 3곡 이상의 음원이 담긴 앨범이에요."],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "공연: 포스터, 리플릿 (표지, 내지, 공연 프로그램)",
      "공연: 또는 출연계약서와 수입증빙자료 (출연료 등)",
      "공연명, 날짜, 장소, 신청자 이름과 역할이 함께 보이는 자료",
      "음원: 곡명, 발매일, 신청자 이름과 역할(크레딧)이 보이는 자료",
    ],
    notes: [
      "같은 이름의 공연도 6개월 이상 차이가 나거나 프로그램 내용이 다르면 따로 인정돼요.",
      "MR, Inst 곡은 실적으로 인정되지 않아요.",
      "SNS, 유튜브 게시물은 공연 실적으로 인정되지 않아요.",
    ],
  },
  {
    id: "popular-music",
    name: "음악 (대중음악)",
    group: "음악",
    period: "최근 5년",
    roles: [
      {
        id: "participant",
        name: "공연 참여자 (가수, 연주자 등)",
        criteria: ["3편 이상의 음악 공연 참여"],
        verified: true,
      },
      {
        id: "conductor",
        name: "지휘자",
        criteria: ["3편 이상의 음악 공연 지휘"],
        verified: true,
      },
      {
        id: "stage-staff",
        name: "공연 기획·기술지원",
        criteria: ["3편 이상의 음악 공연 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "performer",
        name: "음원 실연자 (가창, 연주)",
        criteria: ["3곡 이상의 음원에 가창 또는 연주로 참여"],
        verified: true,
      },
      {
        id: "composer",
        name: "작사·작곡가",
        criteria: ["3곡 이상의 음원 작사 또는 작곡"],
        verified: true,
      },
      {
        id: "staff",
        name: "음원 기획·기술지원",
        criteria: ["3장 이상의 앨범 기획 또는 기술지원 참여", "1장은 3곡 이상의 음원이 담긴 앨범이에요."],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "공연: 포스터, 리플릿 (표지, 내지)",
      "공연: 또는 출연계약서와 수입증빙자료",
      "공연명, 날짜, 장소, 신청자 이름과 역할이 함께 보이는 자료",
      "음원: 음원 플랫폼 자료 (앨범명, 가수명, 발매일, 발행처(제작사), 발매곡 수, 크레딧으로 역할 확인)",
      "음원: 저작권 또는 작품등록 서류. 자작곡은 저작물 등록 확인서, 작품확인서, 앨범정보가 포함된 유통계약서 중 1개",
      "커버곡이라면: 저작물 사용승인서와 앨범정보가 포함된 유통계약서, 저작인격동의서, 원저작자와의 사용 승인 계약서 중 1개",
      "리메이크곡이라면: 개작동의서 (필수)",
    ],
    notes: [
      "같은 이름의 공연도 6개월 이상 차이가 나거나 프로그램 내용이 다르면 따로 인정돼요.",
      "MR, Inst 곡은 실적으로 인정되지 않아요.",
      "실물 음반(CD 등)만으로는 실제 발매 여부를 확인하기 어려워 인정이 어려워요.",
      "기존 곡을 쓴 경우, 적법하게 복제·배포했다는 서류가 제출한 실적 전부에 있어야 해요.",
      "SNS, 유튜브 게시물은 공연 실적으로 인정되지 않아요.",
    ],
  },
  {
    id: "gugak",
    name: "국악",
    group: "국악",
    period: "최근 5년",
    roles: [
      {
        id: "participant",
        name: "공연 참여자 (소리, 연주 등)",
        criteria: ["3편 이상의 국악 공연 참여"],
        verified: true,
      },
      {
        id: "conductor",
        name: "지휘자",
        criteria: ["3편 이상의 국악 공연 지휘"],
        verified: true,
      },
      {
        id: "stage-staff",
        name: "공연 기획·기술지원",
        criteria: ["3편 이상의 국악 공연 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "performer",
        name: "음원 실연자 (가창, 연주)",
        criteria: ["3곡 이상의 음원에 가창 또는 연주로 참여"],
        verified: true,
      },
      {
        id: "composer",
        name: "작사·작곡가",
        criteria: ["3곡 이상의 음원 작사 또는 작곡"],
        verified: true,
      },
      {
        id: "staff",
        name: "음원 기획·기술지원",
        criteria: ["3장 이상의 앨범 기획 또는 기술지원 참여", "1장은 3곡 이상의 음원이 담긴 앨범이에요."],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "공연: 포스터, 리플릿 (표지, 내지, 공연 프로그램)",
      "공연: 또는 출연계약서와 수입증빙자료 (출연료 등)",
      "공연명, 날짜, 장소, 신청자 이름과 역할이 함께 보이는 자료",
      "음원: 곡명, 발매일, 신청자 이름과 역할(크레딧)이 보이는 자료",
    ],
    notes: [
      "같은 이름의 공연도 6개월 이상 차이가 나거나 프로그램 내용이 다르면 따로 인정돼요.",
      "MR, Inst 곡은 실적으로 인정되지 않아요.",
      "SNS, 유튜브 게시물은 공연 실적으로 인정되지 않아요.",
    ],
  },
  {
    id: "dance",
    name: "무용",
    group: "무용",
    period: "최근 5년",
    roles: [
      {
        id: "dancer",
        name: "무용수",
        criteria: ["3편 이상의 무용 공연 출연"],
        verified: true,
      },
      {
        id: "choreographer",
        name: "안무가",
        criteria: ["1회 이상 무용 공연 안무", "안무가는 공동 창작품을 n분의 1로 계산해요."],
        verified: true,
      },
      {
        id: "staff",
        name: "기획·기술지원",
        criteria: ["3편 이상의 무용 공연 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "공연 포스터, 리플릿 (공연명, 날짜, 장소, 신청자 이름과 역할)",
      "또는 출연계약서와 수입증빙자료",
    ],
    notes: ["같은 이름의 공연도 6개월 이상 차이가 나거나 프로그램 내용이 다르면 따로 인정돼요."],
  },
  {
    id: "theater",
    name: "연극",
    group: "연극",
    period: "최근 5년",
    roles: [
      {
        id: "actor",
        name: "배우",
        criteria: [
          "3편 이상의 연극 공연 출연",
          "장기공연은 12주 이상 연속, 총 36회 이상 출연하면 '5년 동안 3편'으로 인정",
          "8주 이상 연속, 총 24회 이상 출연하면 '5년 동안 2편'으로 인정",
        ],
        verified: true,
      },
      {
        id: "director",
        name: "연출가",
        criteria: ["1회 이상 연극 공연 연출"],
        verified: true,
      },
      {
        id: "playwright",
        name: "극작가",
        criteria: ["1편 이상의 희곡이 연극 공연으로 발표"],
        verified: true,
      },
      {
        id: "staff",
        name: "기획·기술지원 스태프 (무대, 조명, 음향 등)",
        criteria: ["3편 이상의 연극 공연 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "공연 포스터, 리플릿 (공연명, 날짜, 장소, 신청자 이름과 역할)",
      "또는 출연계약서와 수입증빙자료",
    ],
    notes: [
      "같은 이름의 공연도 6개월 이상 차이가 나거나 프로그램 내용이 다르면 따로 인정돼요.",
      "무용수가 연극에 출연했다면 연극 기준이 적용돼요. 분야는 작품을 기준으로 정해요.",
    ],
  },
  {
    id: "film",
    name: "영화",
    group: "영화",
    period: "최근 5년",
    roles: [
      {
        id: "actor",
        name: "배우",
        criteria: ["3편 이상의 영화 출연"],
        verified: true,
      },
      {
        id: "director",
        name: "연출가 (감독)",
        criteria: ["1회 이상 영화 연출"],
        verified: true,
      },
      {
        id: "writer",
        name: "극작가 (시나리오)",
        criteria: ["1편 이상의 영화 각본"],
        verified: true,
      },
      {
        id: "staff",
        name: "기획·기술지원 스태프 (촬영, 조명, 미술, 편집 등)",
        criteria: ["2편 이상의 영화 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "포털 영화검색, 한국영화데이터베이스(KMDb), 영화관입장권통합전산망 등에서 참여가 확인되는 화면",
      "또는 출연계약서(출연확인서)와 수입증빙자료",
    ],
    notes: ["40분 미만의 단편영화는 2편 이상을 내면 '5년 동안 1편' 기준을 채운 것으로 봐요."],
  },
  {
    id: "broadcast",
    name: "연예 (방송)",
    group: "연예",
    period: "최근 5년",
    roles: [
      {
        id: "performer",
        name: "출연자 (배우, 개그맨, 광고 모델, 성우 등)",
        criteria: [
          "3편 이상의 TV·라디오 프로그램 출연",
          "드라마, 예능, 교양 프로그램에 16회 이상 고정 출연하면 '5년 동안 3편'으로 인정",
        ],
        verified: true,
      },
      {
        id: "mc",
        name: "출연자 (MC)",
        criteria: ["1편 이상의 프로그램 진행"],
        verified: true,
      },
      {
        id: "writer",
        name: "작가·연출가",
        criteria: ["1편 이상의 방송 프로그램 집필 또는 연출"],
        verified: true,
      },
      {
        id: "staff",
        name: "기획·기술지원 스태프",
        criteria: ["3편 이상의 방송 프로그램 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "방송국 홈페이지 화면 (URL 포함)",
      "또는 등급확인서(출연확인서)와 수입증빙자료 (출연료 등)",
    ],
    notes: [],
  },
  {
    id: "live-show",
    name: "연예 (공연)",
    group: "연예",
    period: "최근 5년",
    roles: [
      {
        id: "performer",
        name: "공연자 (마술사, 곡예사, 개그맨, 패션쇼 모델 등)",
        criteria: [
          "3편(회) 이상의 공연 출연",
          "장기공연은 12주 이상 연속, 총 36회 이상 출연하면 '5년 동안 3편'으로 인정",
          "8주 이상 연속, 총 24회 이상 출연하면 '5년 동안 2편'으로 인정",
        ],
        verified: true,
      },
      {
        id: "staff",
        name: "기획·기술지원 스태프",
        criteria: ["3편 이상의 공연 기획 또는 기술지원 참여"],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["3편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "공연 포스터, 리플릿 (공연명, 날짜, 장소, 신청자 이름과 역할)",
      "또는 출연계약서와 수입증빙자료",
    ],
    notes: ["같은 이름의 공연도 6개월 이상 차이가 나거나 공연 내용이 다르면 따로 인정돼요."],
  },
  {
    id: "comics",
    name: "만화",
    group: "만화",
    period: "최근 5년",
    roles: [
      {
        id: "artist",
        name: "작가 (글, 그림 등)",
        criteria: [
          "아래 중 하나를 채우면 돼요.",
          "1편 이상 (6개월 이상 연재하면 '5년 동안 1편'으로 인정)",
          "또는 5편 이상",
          "또는 1권 이상",
        ],
        verified: true,
      },
      {
        id: "planner",
        name: "기술지원 및 기획 (채색, 배경, 명암 등)",
        criteria: [
          "3편 이상 참여",
          "참여 작품 3편의 연재 기간 합이 2년 이상이면 '5년 동안 3편'으로 인정",
        ],
        verified: true,
      },
      {
        id: "critic",
        name: "비평가",
        criteria: ["5편 이상의 비평 발표 또는 1권 이상의 비평집 출간"],
        verified: true,
      },
    ],
    evidence: [
      "연재 플랫폼 화면 캡처 (작품명, 작가명, 연재일이 보이게)",
      "연재 계약서",
      "단행본은 표지, 발행정보면(ISBN, 발행일), 목차 또는 작품 수록면",
    ],
    notes: [
      "작품 발표일, 작품명, 발표 매체, 신청자 이름이 확인되어야 해요.",
      "예명(필명)으로 활동했다면 실명과 대조할 수 있는 계약서나 통장 내역을 함께 내요.",
    ],
  },
];

export const JOBS: Job[] = [
  // 만화
  { label: "웹툰 작가", keywords: ["웹툰", "웹툰작가", "그림작가", "툰"], fieldId: "comics", roleId: "artist" },
  { label: "만화가", keywords: ["만화", "만화가", "만화작가", "코믹스"], fieldId: "comics", roleId: "artist" },
  { label: "웹툰 글작가 (스토리)", keywords: ["글작가", "스토리작가", "웹툰 스토리", "각색"], fieldId: "comics", roleId: "artist" },
  { label: "웹툰 어시스턴트 (채색, 배경, 명암)", keywords: ["어시", "어시스턴트", "채색", "선화", "배경 작가", "명암"], fieldId: "comics", roleId: "planner" },
  { label: "웹툰 PD (기획)", keywords: ["웹툰 pd", "웹툰pd", "만화 기획", "웹툰 기획"], fieldId: "comics", roleId: "planner" },
  { label: "만화 평론가", keywords: ["만화 평론", "만화 비평"], fieldId: "comics", roleId: "critic" },
  // 문학
  { label: "시인", keywords: ["시인", "동시", "시조"], fieldId: "literature", roleId: "poet" },
  { label: "수필가", keywords: ["수필", "에세이", "에세이스트"], fieldId: "literature", roleId: "poet" },
  { label: "소설가", keywords: ["소설", "소설가", "작가", "평전"], fieldId: "literature", roleId: "novelist" },
  {
    label: "웹소설 작가",
    keywords: ["웹소설", "웹소설작가", "장르소설", "라이트노벨"],
    fieldId: "literature",
    roleId: "novelist",
    note: "웹소설은 100화 이상 유료 연재하거나 완결하면 소설가 1편으로 인정돼요.",
  },
  {
    label: "동화작가",
    keywords: ["동화", "아동문학", "그림책"],
    fieldId: "literature",
    roleId: "novelist",
    note: "동화와 그림책은 장르에 따라 적용 기준이 달라질 수 있어요. 재단에 확인하세요.",
  },
  { label: "극작가 (연극 공연)", keywords: ["극작가", "극작", "연극 대본"], fieldId: "theater", roleId: "playwright" },
  { label: "희곡 작가 (문예지 발표)", keywords: ["희곡"], fieldId: "literature", roleId: "playwright" },
  { label: "문학 평론가", keywords: ["평론", "평론가", "문학평론"], fieldId: "literature", roleId: "critic" },
  // 미술
  { label: "화가", keywords: ["화가", "회화", "페인터", "서양화"], fieldId: "fine-art", roleId: "artist" },
  { label: "조각가", keywords: ["조각", "조각가"], fieldId: "fine-art", roleId: "artist" },
  { label: "설치·미디어 아티스트", keywords: ["설치미술", "미디어아트", "미디어 아티스트", "현대미술", "시각예술"], fieldId: "fine-art", roleId: "artist" },
  {
    label: "일러스트레이터 (책 삽화)",
    keywords: ["일러스트", "일러스트레이터", "삽화", "북일러스트"],
    fieldId: "fine-art",
    roleId: "book",
    note: "책 삽화는 일반미술의 단행본 기준이에요. 전시 위주라면 작가 기준, 상업 디자인 위주라면 디자인/공예 기준을 확인하세요.",
  },
  { label: "큐레이터 (전시 기획)", keywords: ["큐레이터", "전시기획", "전시 기획", "학예사"], fieldId: "fine-art", roleId: "planner" },
  { label: "미술 평론가", keywords: ["미술평론", "미술 비평"], fieldId: "fine-art", roleId: "critic" },
  { label: "디자이너", keywords: ["디자이너", "디자인", "그래픽디자인", "시각디자인"], fieldId: "design-craft", roleId: "artist" },
  { label: "공예가", keywords: ["공예", "공예가", "도예", "도예가", "금속공예", "목공예", "섬유"], fieldId: "design-craft", roleId: "artist" },
  { label: "서예가", keywords: ["서예", "서예가", "캘리그라피"], fieldId: "traditional-art", roleId: "artist" },
  { label: "전통회화 작가", keywords: ["민화", "한국화", "불화", "전통미술"], fieldId: "traditional-art", roleId: "artist" },
  // 사진, 건축
  { label: "사진작가", keywords: ["사진", "사진작가", "포토그래퍼"], fieldId: "photo", roleId: "artist" },
  { label: "건축가", keywords: ["건축", "건축가"], fieldId: "architecture", roleId: "artist" },
  // 음악
  { label: "성악가 (공연)", keywords: ["성악", "성악가", "소프라노", "테너", "바리톤"], fieldId: "classical-music", roleId: "participant" },
  { label: "클래식 연주자 (공연)", keywords: ["피아니스트", "바이올리니스트", "첼리스트", "클래식", "연주자", "오케스트라", "실내악"], fieldId: "classical-music", roleId: "participant" },
  { label: "작곡가 (클래식)", keywords: ["클래식 작곡", "현대음악"], fieldId: "classical-music", roleId: "composer" },
  { label: "클래식 공연 기획", keywords: ["공연 기획", "음악 기획", "기획사"], fieldId: "classical-music", roleId: "stage-staff" },
  { label: "음악 평론가", keywords: ["음악평론", "음악 평론", "음악 비평"], fieldId: "classical-music", roleId: "critic" },
  { label: "지휘자", keywords: ["지휘", "지휘자"], fieldId: "classical-music", roleId: "conductor" },
  { label: "가수 (음원)", keywords: ["가수", "보컬", "싱어", "아이돌"], fieldId: "popular-music", roleId: "performer" },
  { label: "가수·밴드 (공연)", keywords: ["라이브", "공연 가수", "밴드 공연"], fieldId: "popular-music", roleId: "participant" },
  { label: "싱어송라이터", keywords: ["싱어송라이터", "인디", "밴드", "래퍼", "랩", "힙합"], fieldId: "popular-music", roleId: "performer" },
  { label: "세션 연주자 (음원)", keywords: ["세션", "기타리스트", "드러머", "베이시스트", "키보디스트"], fieldId: "popular-music", roleId: "performer" },
  { label: "작곡가·작사가 (대중음악)", keywords: ["작곡", "작곡가", "작사", "작사가", "편곡", "편곡가", "프로듀서", "비트메이커"], fieldId: "popular-music", roleId: "composer" },
  { label: "레코딩·믹싱 엔지니어 (음원)", keywords: ["레코딩", "엔지니어", "믹싱", "마스터링"], fieldId: "popular-music", roleId: "staff" },
  { label: "음향·공연 스태프 (음악 공연)", keywords: ["음향", "공연 음향", "콘서트 스태프"], fieldId: "popular-music", roleId: "stage-staff" },
  // 국악
  { label: "국악인 (공연)", keywords: ["국악", "국악인", "판소리", "소리꾼", "가야금", "해금", "대금", "거문고", "민요", "타악"], fieldId: "gugak", roleId: "participant" },
  { label: "국악인 (음원)", keywords: ["국악 음반", "국악 음원"], fieldId: "gugak", roleId: "performer" },
  { label: "국악 작곡가", keywords: ["국악 작곡", "창작국악"], fieldId: "gugak", roleId: "composer" },
  // 무용
  { label: "무용수", keywords: ["무용", "무용수", "댄서", "발레", "현대무용", "한국무용", "발레리나"], fieldId: "dance", roleId: "dancer" },
  { label: "무용 기획·스태프", keywords: ["무용 기획", "무용 스태프"], fieldId: "dance", roleId: "staff" },
  { label: "안무가", keywords: ["안무", "안무가", "코레오그래퍼"], fieldId: "dance", roleId: "choreographer" },
  // 연극
  { label: "연극배우", keywords: ["연극", "연극배우", "배우", "무대배우"], fieldId: "theater", roleId: "actor" },
  {
    label: "뮤지컬 배우",
    keywords: ["뮤지컬", "뮤지컬배우"],
    fieldId: "theater",
    roleId: "actor",
    note: "분야는 작품을 기준으로 정해요. 뮤지컬이 어느 분야로 분류되는지 재단에 확인하세요.",
  },
  { label: "연출가 (연극)", keywords: ["연출", "연출가", "연극연출"], fieldId: "theater", roleId: "director" },
  { label: "무대·조명·음향 스태프 (연극)", keywords: ["무대감독", "조명디자이너", "무대디자이너", "무대", "조명", "의상"], fieldId: "theater", roleId: "staff" },
  // 영화
  { label: "영화배우", keywords: ["영화배우", "영화 배우", "단역", "조연"], fieldId: "film", roleId: "actor" },
  { label: "영화감독", keywords: ["영화감독", "감독", "단편영화", "독립영화"], fieldId: "film", roleId: "director" },
  { label: "시나리오 작가", keywords: ["시나리오", "시나리오작가", "각본", "각본가"], fieldId: "film", roleId: "writer" },
  {
    label: "영화 스태프",
    keywords: ["촬영감독", "촬영", "영화 스태프", "편집", "미술감독", "영화 조명"],
    fieldId: "film",
    roleId: "staff",
  },
  // 방송, 공연
  { label: "방송 출연자 (탤런트, 개그맨)", keywords: ["탤런트", "개그맨", "코미디언", "방송인", "예능", "광고모델", "광고 모델"], fieldId: "broadcast", roleId: "performer" },
  { label: "MC (방송 진행자)", keywords: ["mc", "진행자", "아나운서", "라디오 dj", "dj"], fieldId: "broadcast", roleId: "mc" },
  { label: "성우", keywords: ["성우", "더빙"], fieldId: "broadcast", roleId: "performer" },
  { label: "방송작가", keywords: ["방송작가", "구성작가", "드라마작가", "드라마 작가", "라디오작가"], fieldId: "broadcast", roleId: "writer" },
  { label: "방송 스태프", keywords: ["방송 스태프", "조연출", "fd", "방송 기술"], fieldId: "broadcast", roleId: "staff" },
  { label: "마술사", keywords: ["마술", "마술사", "매지션"], fieldId: "live-show", roleId: "performer" },
  { label: "곡예사·서커스", keywords: ["곡예", "곡예사", "서커스", "저글링"], fieldId: "live-show", roleId: "performer" },
  { label: "패션쇼 모델", keywords: ["패션모델", "패션쇼", "런웨이", "모델"], fieldId: "live-show", roleId: "performer" },
  { label: "공연 스태프 (연예)", keywords: ["공연 스태프", "공연기획"], fieldId: "live-show", roleId: "staff" },
];

export type Method = "publish" | "income" | "exception" | "newcomer";

export const METHODS: Record<Method, { title: string; summary: string; validity: string }> = {
  publish: {
    title: "공개 발표된 예술활동",
    summary: "공연, 전시, 출판, 연재처럼 공개적으로 발표한 실적으로 증명해요. 가장 일반적인 방법이에요.",
    validity: "유효기간 5년",
  },
  income: {
    title: "예술활동 수입",
    summary: "예술활동으로 받은 돈으로 증명해요. 최근 1년 120만원 이상, 또는 최근 5년 600만원 이상이어야 해요.",
    validity: "재단 안내 기준: 1년 기준은 유효기간 1년, 5년 기준은 유효기간 5년",
  },
  exception: {
    title: "기준 외 활동",
    summary: "원로예술인(만 70세 이상), 경력단절 예술인, 발표 주기가 긴 특수한 방식의 예술인이 심의를 거쳐 증명해요.",
    validity: "원로예술인은 유효기간 없음, 경력단절과 특수한 방식은 5년",
  },
  newcomer: {
    title: "신진예술인",
    summary: "예술활동증명을 한 번도 완료한 적 없는 분만 신청할 수 있어요. 최근 2년 안에 1회 이상의 전문 예술활동이면 돼요.",
    validity: "유효기간 2년, 연장 불가",
  },
};

export const SOURCES = [
  { label: "한국예술인복지재단 분야별 기준 안내", url: "https://www.kawf.kr/social/sub01_2.do" },
  { label: "한국예술인복지재단 자료준비 예시", url: "https://www.kawf.kr/social/sub01_5.do" },
  { label: "한국예술인복지재단 유효기간 안내", url: "https://www.kawf.kr/social/sub01_9.do" },
  { label: "예술인경력정보시스템 공개 발표된 예술활동", url: "https://www.kawfartist.kr/views/cms/hkor/cs/cs01/cs01005_01.jsp" },
  { label: "예술인경력정보시스템 예술활동 수입", url: "https://www.kawfartist.kr/views/cms/hkor/cs/cs01/cs01005_02.jsp" },
  { label: "예술인경력정보시스템 기준 외 활동", url: "https://www.kawfartist.kr/views/cms/hkor/cs/cs01/cs01005_03.jsp" },
  { label: "예술인경력정보시스템 신진예술활동증명", url: "https://www.kawfartist.kr/views/cms/hkor/cs/cs01/cs01005_05.jsp" },
  { label: "예술활동증명 운영지침 (2024.8.13)", url: "https://www.kawf.kr/files/Operation_guidelines_20240813.pdf" },
  { label: "정책브리핑: 유효기간 5년 단일화", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148917084" },
];

export function getField(id: string) {
  return FIELDS.find((f) => f.id === id);
}

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");

export function searchJobs(query: string): Job[] {
  const q = norm(query);
  if (!q) return [];
  const scored = JOBS.map((job) => {
    const label = norm(job.label);
    let score = 0;
    if (label === q) score = 100;
    else if (label.includes(q)) score = 60;
    for (const k of job.keywords) {
      const kk = norm(k);
      if (kk === q) score = Math.max(score, 90);
      else if (q.includes(kk) && kk.length >= 2) score = Math.max(score, 40 + kk.length);
      else if (kk.includes(q)) score = Math.max(score, 30);
    }
    const field = getField(job.fieldId);
    if (field && norm(field.name).includes(q)) score = Math.max(score, 20);
    return { job, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, 6).map((s) => s.job);
}
