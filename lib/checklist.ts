import { Field, Method, Role } from "./data";

export type Stage = "new" | "renew";

export type Section = {
  title: string;
  items: string[];
  tone?: "default" | "warn";
};

export function buildChecklist(field: Field, role: Role, stage: Stage, method: Method): Section[] {
  const sections: Section[] = [];

  // 1. 충족해야 할 기준
  if (method === "publish") {
    sections.push({
      title: `채워야 할 기준 · ${field.name} ${role.name}`,
      items: [...role.criteria, `실적 산정 기간: ${field.period}`],
      tone: role.verified ? "default" : "warn",
    });
  } else if (method === "newcomer") {
    sections.push({
      title: "채워야 할 기준 · 신진예술인",
      items: [
        "예술활동증명을 한 번도 완료한 적이 없어야 해요.",
        `최근 2년 안에 ${field.name} 분야의 전문 예술활동 1회 이상`,
        "2년 뒤에는 신진으로 연장할 수 없고, 일반 기준(공개 발표 또는 수입)으로 다시 신청해야 해요.",
      ],
    });
  } else if (method === "income") {
    sections.push({
      title: "채워야 할 기준 · 예술활동 수입",
      items: [
        "최근 1년 동안 예술활동 수입 120만원 이상, 또는 최근 5년 동안 600만원 이상",
        "세전 금액이 아니라 내게 실제로 들어온 실수령액으로 계산해요.",
        "단체가 아닌 개인에게 들어온 수입이어야 해요.",
        "기부금, 국고보조금 수입은 해당 예술활동이 끝난 뒤에 신청할 수 있어요.",
      ],
    });
  } else {
    sections.push({
      title: "채워야 할 기준 · 기준 외 활동",
      items: [
        "원로예술인: 오랜 기간 전문 예술활동을 한 만 70세 이상",
        "경력단절 예술인: 질병, 임신, 출산, 육아, 가족 돌봄, 군 복무 등으로 기준 기간 안에 최소 실적을 채우지 못한 경우",
        "특수한 방식: 발표 주기나 준비 기간이 오래 걸리는 방식으로 작업하는 경우 (실적 산정 기간 제한 없음)",
        "재단 심의위원회의 검토를 거쳐 결정돼요.",
      ],
    });
  }

  // 2. 제출 서류
  if (method === "publish" || method === "newcomer") {
    sections.push({ title: `준비할 실적 자료 · ${field.name}`, items: field.evidence });
  } else if (method === "income") {
    sections.push({
      title: "준비할 수입 자료",
      items: [
        `예술활동 자료: ${field.evidence[0]}`,
        "통장사본 (은행명, 계좌번호, 예금주가 보이게)",
        "입금내역 (입금일 연·월·일, 입금액, 입금자). 계좌번호 숨김 표시를 해제하세요.",
        "또는 통장사본 대신 은행 거래내역확인서",
        "계약서 (계약기간, 계약금, 계약 당사자가 보여야 함)",
        "지급처가 개인사업자 이름이면 사업자등록증 또는 계약서를 함께 내요.",
      ],
    });
    sections.push({
      title: "수입 자료 주의사항",
      items: [
        "통장사본과 입금내역의 계좌번호가 같아야 해요.",
        "모바일뱅킹 거래내역 캡처는 통장사본으로 인정받기 어려워요.",
        "계약서만으로 금액이 확인되지 않으면 통장사본과 입금내역을 함께 내세요.",
      ],
      tone: "warn",
    });
  } else {
    sections.push({
      title: "준비할 자료",
      items: [
        "원로예술인: 포트폴리오, 약력 확인 자료, 언론 보도, 문화예술 관련 공적 자료",
        "경력단절: 사유 증빙 (진단서, 가족관계증명서, 병적증명서 등)",
        `경력단절: 경력단절 이전의 공개 발표 실적 자료 (${field.evidence[0]})`,
        "특수한 방식: 작업 방식과 기간을 보여주는 자료 (구체적인 서식은 재단 안내를 확인하세요)",
      ],
    });
  }

  // 3. 계약서 공통 요건
  sections.push({
    title: "계약서를 낸다면",
    items: [
      "계약 당사자 이름(기관명), 양측 날인, 계약 체결일, 계약 기간, 내 역할이 모두 보여야 해요.",
      "날인이 빠진 계약서는 인정되지 않아요.",
    ],
  });

  // 4. 직군 메모
  if (field.notes.length) sections.push({ title: `${field.name} 분야 참고`, items: field.notes });

  // 5. 재신청
  if (stage === "renew") {
    sections.push({
      title: "재신청(갱신)이라면",
      items: [
        "유효기간 만료 6개월 전부터 재신청할 수 있어요. 재신청일은 예술인경력정보시스템 > 예술활동증명 > 신청내역에서 확인해요.",
        "신규 신청과 같은 메뉴(신청하기)에서 '재신청'으로 진행하고, 같은 심사를 거쳐요.",
        "예전에 낸 자료가 자동으로 인정되지 않아요. 재신청 시점 기준 최근 기간의 실적을 다시 준비하세요.",
        "신진예술인으로 완료했던 분은 일반 기준(공개 발표, 수입, 기준 외 활동)으로 신청해야 해요.",
        "예술활동증명 누적 기간이 20년 이상이면 재신청이 면제될 수 있어요. 본인 해당 여부를 재단에 확인하세요.",
        "만 70세 이상 원로예술인, 무형문화재 보유자, 전승교육사는 유효기간이 적용되지 않아요.",
        "복지사업 신청 시 유효기간이 6개월 이상 남아 있어야 하는 사업이 있어요.",
      ],
    });
  }

  // 6. 공통
  sections.push({
    title: "모든 신청자 공통",
    items: [
      "예술인경력정보시스템(kawfartist.kr)에서 온라인으로 신청해요.",
      "파일은 PDF, JPG처럼 수정할 수 없는 형식으로 올려요. hwp, doc, xlsx, pptx는 인정되지 않아요.",
      "날짜가 필요한 자료는 연, 월, 일이 모두 보이게 준비하세요.",
      "예명으로 활동했다면 본명과 예명이 함께 확인되는 계약서, 통장 내역, 협단체 확인서를 같이 내요.",
    ],
  });

  sections.push({
    title: "실적으로 인정되지 않는 것",
    items: [
      "경연대회(콩쿠르, 공모전), 봉사활동, 축제나 행사 출연·기획",
      "학교 안에서 학생을 대상으로 한 활동",
      "현장 사진, 큐시트, 대본, 기획서, 견적서, 정산서 (참고 자료로만 쓰여요)",
      "허위 자료로 신청하면 일정 기간 신청이 제한되고 지원금이 환수될 수 있어요.",
    ],
    tone: "warn",
  });

  return sections;
}
