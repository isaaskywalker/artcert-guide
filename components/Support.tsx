import { PROGRAMS, SUPPORT_SOURCES } from "@/lib/support";

export default function Support({ onCert }: { onCert: () => void }) {
  return (
    <section className="support">
      <div className="support-intro">
        <p className="eyebrow">모든 사업의 기본 조건</p>
        <p className="support-lead">
          재단 복지사업은 <strong>예술활동증명이 유효한 예술인</strong>만 신청할 수 있어요. 사업에 따라 유효기간이 6개월 이상
          남아 있어야 하는 경우도 있어요.
        </p>
        <button className="link-btn" onClick={onCert}>
          아직 증명이 없다면, 증명 준비부터 하기
        </button>
      </div>

      <div className="programs">
        {PROGRAMS.map((p) => (
          <article key={p.id} className="program">
            <span className={`kind kind-${p.kind === "현금 지원" ? "cash" : p.kind.startsWith("융자") ? "loan" : "etc"}`}>{p.kind}</span>
            <h3>{p.name}</h3>
            {p.amount && <p className="amount">{p.amount}</p>}
            {p.amountNote && <p className="amount-note">{p.amountNote}</p>}
            <ul>
              {p.conditions.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <p className="status">{p.status}</p>
            <a href={p.link.url} target="_blank" rel="noreferrer">
              {p.link.label}
            </a>
          </article>
        ))}
      </div>

      <p className="muted small">
        금액과 조건은 2026년 공고 기준이에요. 매년 공고마다 바뀌니 신청 전에 그해 공고문을 꼭 확인하세요.
      </p>
      <details className="support-sources">
        <summary>지원사업 참고 자료</summary>
        <ul>
          {SUPPORT_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
