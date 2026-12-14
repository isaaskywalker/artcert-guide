import Finder from "@/components/Finder";
import { SOURCES } from "@/lib/data";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="mark" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <h1>
          예술이 돈이 된다는 걸{" "}
          <br />
          보여주마
        </h1>
        <p className="lead">
          직업을 입력하면 한국예술인복지재단 예술활동증명 기준으로 내 분야와 준비할 서류를 알려드려요.
        </p>
      </header>

      <Finder />

      <footer className="footer">
        <p className="disclaimer">
          이 사이트는 재단의 공식 서비스가 아니에요. 2026년 12월에 재단이 공개한 안내를 바탕으로 정리했고, 기준은 바뀔 수
          있어요. 신청 전에 반드시 재단 안내를 확인하세요.
        </p>
        <details>
          <summary>참고한 자료</summary>
          <ul>
            {SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </main>
  );
}
