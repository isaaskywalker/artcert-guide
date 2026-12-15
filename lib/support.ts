// 지원금·복지사업 데이터
// 조사 기준: 2026년 12월, 한국예술인복지재단 공고와 보도자료. 매년 공고 내용이 바뀌므로 연도를 함께 표시한다.

export type Program = {
  id: string;
  name: string;
  kind: "현금 지원" | "융자 (빌려주는 돈)" | "보험료 지원" | "서비스";
  amount: string; // 큰 글씨로 보여줄 한도
  amountNote?: string;
  conditions: string[];
  status: string; // 2026년 운영 상황
  link: { label: string; url: string };
};

export const PROGRAMS: Program[] = [
  {
    id: "prep-fund",
    name: "예술활동준비금 (구 창작준비금)",
    kind: "현금 지원",
    amount: "1인 300만원",
    amountNote: "2026년 18,333명 지원",
    conditions: [
      "공고일 기준으로 예술활동증명이 유효해야 해요.",
      "소득인정액이 기준 중위소득 120% 이내 (2026년 1인 가구 월 3,077,086원)",
      "소득인정액 = 월 소득평가액 + 재산의 월 소득환산액",
      "2년 연속 받을 수 없어요. 2025년 선정자는 2026년에, 2026년 선정자는 2027년에 신청할 수 없어요.",
      "같은 해 예술로(路) 사업, K-ART 청년 창작자 지원사업, 청년예술인 예술활동 적립계좌에 선정되면 중복으로 받을 수 없어요.",
    ],
    status: "2026년 접수는 3월 23일부터 4월 17일까지였고 마감됐어요. 2027년 공고를 기다려 주세요.",
    link: { label: "예술활동준비금시스템", url: "https://www.kawfartist.net" },
  },
  {
    id: "living-loan",
    name: "생활안정자금 융자",
    kind: "융자 (빌려주는 돈)",
    amount: "최대 700만원",
    amountNote: "긴급 생활자금은 최대 500만원",
    conditions: [
      "용도: 의료비, 부모요양비, 장례비, 결혼자금, 긴급 생활자금",
      "금리 연 2.5% (분기별 변동), 기간 3년 (거치 없음 또는 1년 거치), 원리금 균등분할상환",
      "신청일 현재 일반 예술활동증명을 완료한 예술인. 신진예술인은 신청할 수 없어요.",
      "긴급 생활자금은 직전년도 소득금액 2천만원 이하",
      "지금 재단 융자를 이용 중이면 신청할 수 없어요.",
      "서류: 신분증 사본, 주민등록등본, 소득금액증명원, 가족관계증명서, 금융교육이수증",
      "개인 신용도에 따라 승인 여부와 금액이 정해져요.",
    ],
    status: "2026년에는 한시적으로 상시 접수로 운영했어요. 2027년 운영 방식은 바뀔 수 있어요.",
    link: { label: "예술인생활안정자금 누리집", url: "https://www.artloan.kr" },
  },
  {
    id: "jeonse-loan",
    name: "전세자금 융자",
    kind: "융자 (빌려주는 돈)",
    amount: "최대 1억 2천만원",
    amountNote: "임차보증금의 80% 이내",
    conditions: ["금리 연 1.95%", "예술활동증명 완료가 필요해요. 세부 자격은 공고를 확인하세요."],
    status: "2026년 접수는 예산 소진으로 11월 10일에 마감됐어요.",
    link: { label: "예술인생활안정자금 누리집", url: "https://www.artloan.kr" },
  },
  {
    id: "pension",
    name: "국민연금 보험료 지원",
    kind: "보험료 지원",
    amount: "보험료의 50%",
    amountNote: "월 최대 37,950원, 최대 12개월",
    conditions: [
      "지역가입자 또는 임의가입자로 낸 국민연금 보험료를 지원해요.",
      "대상: 산재보험 가입 예술인, 고용보험 가입 예술인, 표준계약 체결자, 표준계약 교육 이수자",
    ],
    status: "2026년 접수는 예산 소진으로 7월 31일에 조기 마감됐어요. 재단은 2027년 상반기에 다시 추진할 예정이라고 밝혔어요.",
    link: { label: "재단 국민연금 보험료 지원 안내", url: "https://www.kawf.kr/social/sub08.do" },
  },
  {
    id: "industrial",
    name: "예술인 산재보험",
    kind: "보험료 지원",
    amount: "보험료 일부 지원",
    amountNote: "지원 비율은 재단 안내를 확인하세요",
    conditions: [
      "재단이 가입과 보험사무를 대신 처리해 줘요.",
      "산재보험에 가입하면 국민연금 보험료 지원 대상도 될 수 있어요.",
    ],
    status: "세부 조건은 재단 사회보험 안내를 확인하세요.",
    link: { label: "한국예술인복지재단", url: "https://www.kawf.kr" },
  },
  {
    id: "services",
    name: "자녀돌봄, 심리상담, 예술인패스",
    kind: "서비스",
    amount: "",
    conditions: [
      "자녀돌봄 지원: 주말과 야간 돌봄도 가능해요.",
      "심리상담 지원: 예술인의 마음건강을 위한 상담",
      "예술인패스: 공연, 전시 할인 혜택",
    ],
    status: "2026년 사업계획에 포함된 사업이에요. 신청 시기와 조건은 사업별 공고를 확인하세요.",
    link: { label: "한국예술인복지재단", url: "https://www.kawf.kr" },
  },
];

export const SUPPORT_SOURCES = [
  { label: "2026년 예술활동준비금지원사업 공고", url: "https://www.kawf.kr/notice/sub01View.do?selIdx=19362" },
  { label: "2026년 예술활동준비금지원사업 결과 발표", url: "https://www.kawf.kr/notice/sub01View.do?selIdx=19446" },
  { label: "2026년 생활안정자금 융자 사업 안내 (상시 운영)", url: "https://www.kawf.kr/notice/sub01View.do?selIdx=19695" },
  { label: "보도자료: 생활안정자금 상시 접수 전환", url: "https://www.kawf.kr/notice/sub04View.do?selIdx=19432" },
  { label: "2026년 전세자금 융자 사업 마감 안내", url: "https://www.kawf.kr/notice/sub01View.do?selIdx=19704" },
  { label: "보도자료: 2026년 사업계획 발표", url: "https://www.kawf.kr/notice/sub04View.do?selIdx=19304" },
  { label: "예술인 국민연금 보험료 지원", url: "https://www.kawf.kr/social/sub08.do" },
];
