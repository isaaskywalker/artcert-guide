"use client";

import { useEffect, useMemo, useState } from "react";
import { FIELDS, METHODS, Method, getField, searchJobs } from "@/lib/data";
import { Stage, buildChecklist } from "@/lib/checklist";

type Pick = { fieldId: string; roleId: string; label: string; note?: string };

const SUGGESTIONS = ["웹툰 작가", "싱어송라이터", "연극배우", "화가", "소설가", "무용수"];

export default function Finder() {
  const [query, setQuery] = useState("");
  const [pick, setPick] = useState<Pick | null>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [method, setMethod] = useState<Method | null>(null);
  const [browse, setBrowse] = useState(false);

  const results = useMemo(() => searchJobs(query), [query]);
  const field = pick ? getField(pick.fieldId) : undefined;
  const role = field?.roles.find((r) => r.id === pick?.roleId);

  const reset = () => {
    setPick(null);
    setStage(null);
    setMethod(null);
    setBrowse(false);
  };

  const choose = (p: Pick) => {
    setPick(p);
    setStage(null);
    setMethod(null);
    setBrowse(false);
  };

  useEffect(() => {
    if (method) document.getElementById("checklist")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [method]);

  const methods: Method[] = stage === "new" ? ["publish", "newcomer", "income", "exception"] : ["publish", "income", "exception"];

  return (
    <div className="finder">
      <div className="steps">
      {/* STEP 1 */}
      {!pick && (
        <section className="step">
          <label htmlFor="q" className="eyebrow">
            직업을 입력해 주세요
          </label>
          <div className="search">
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 웹툰 작가"
              autoComplete="off"
              autoFocus
            />
          </div>

          {query && results.length > 0 && (
            <ul className="results" role="listbox">
              {results.map((job) => {
                const f = getField(job.fieldId)!;
                const r = f.roles.find((x) => x.id === job.roleId)!;
                return (
                  <li key={job.label}>
                    <button
                      className="result"
                      onClick={() => choose({ fieldId: job.fieldId, roleId: job.roleId, label: job.label, note: job.note })}
                    >
                      <span className="result-title">{job.label}</span>
                      <span className="result-sub">
                        {f.name} · {r.name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {query && results.length === 0 && (
            <p className="muted small">
              찾는 직업이 없어요. 아래에서 분야를 직접 골라 주세요.
            </p>
          )}

          {!query && (
            <div className="chips">
              {SUGGESTIONS.map((s) => (
                <button key={s} className="chip" onClick={() => setQuery(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <button className="link-btn" onClick={() => setBrowse((v) => !v)}>
            {browse ? "분야 목록 닫기" : "15개 예술 분야에서 직접 고르기"}
          </button>

          {browse && (
            <div className="browse">
              {FIELDS.map((f) => (
                <div key={f.id} className="browse-field">
                  <p className="browse-name">{f.name}</p>
                  <div className="chips">
                    {f.roles.map((r) => (
                      <button
                        key={r.id}
                        className="chip"
                        onClick={() => choose({ fieldId: f.id, roleId: r.id, label: r.name })}
                      >
                        {r.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 선택된 직업 */}
      {pick && field && role && (
        <section className="step">
          <p className="eyebrow">재단 기준으로 보면</p>
          <div className="summary">
            <p className="summary-job">{pick.label}</p>
            <p className="summary-field">
              <strong>{field.name}</strong> 분야 · {role.name}
            </p>
            {pick.note && <p className="note">{pick.note}</p>}
            <button className="link-btn" onClick={reset}>
              다른 직업 찾기
            </button>
          </div>
        </section>
      )}

      {/* STEP 2 */}
      {pick && (
        <section className="step">
          <p className="eyebrow">예술활동증명, 처음인가요?</p>
          <div className="segmented" role="radiogroup">
            <button
              role="radio"
              aria-checked={stage === "new"}
              className={stage === "new" ? "seg on" : "seg"}
              onClick={() => {
                setStage("new");
                setMethod(null);
              }}
            >
              처음 신청해요
            </button>
            <button
              role="radio"
              aria-checked={stage === "renew"}
              className={stage === "renew" ? "seg on" : "seg"}
              onClick={() => {
                setStage("renew");
                setMethod(null);
              }}
            >
              갱신(재신청)해요
            </button>
          </div>
        </section>
      )}

      {/* STEP 3 */}
      {pick && stage && (
        <section className="step">
          <p className="eyebrow">어떤 방법으로 증명할까요?</p>
          <div className="options">
            {methods.map((m) => (
              <button
                key={m}
                className={method === m ? "option on" : "option"}
                aria-pressed={method === m}
                onClick={() => setMethod(m)}
              >
                <span className="option-title">
                  {METHODS[m].title}
                  {m === "publish" && <span className="badge">추천</span>}
                </span>
                <span className="option-sub">{METHODS[m].summary}</span>
                <span className="option-meta">{METHODS[m].validity}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      </div>

      <div className="pane">
        {pick && field && role && stage && method ? (
          <Checklist
            key={`${field.id}-${role.id}-${stage}-${method}`}
            storageKey={`${field.id}:${role.id}:${stage}:${method}`}
            sections={buildChecklist(field, role, stage, method)}
          />
        ) : (
          <div className="placeholder">
            <p className="placeholder-title">준비 목록</p>
            <p>왼쪽에서 직업, 신청 구분, 증명 방법을 고르면 여기에 채워야 할 기준과 준비할 서류가 나와요.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Checklist({ sections, storageKey }: { sections: ReturnType<typeof buildChecklist>; storageKey: string }) {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cl:" + storageKey);
      if (saved) setDone(JSON.parse(saved));
    } catch {}
  }, [storageKey]);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("cl:" + storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const docSections = sections.filter((s) => s.title.startsWith("준비할"));
  const total = docSections.reduce((n, s) => n + s.items.length, 0);
  const checked = docSections.reduce((n, s) => n + s.items.filter((_, i) => done[`${s.title}-${i}`]).length, 0);

  return (
    <section id="checklist" className="checklist">
      <div className="checklist-head">
        <h2>준비 목록</h2>
        <span className="progress">
          {checked}/{total}
        </span>
      </div>
      <div className="checklist-body">
      {sections.map((s) => {
        const isDocs = s.title.startsWith("준비할");
        return (
          <div key={s.title} className={s.tone === "warn" ? "block warn" : "block"}>
            <h3>{s.title}</h3>
            {s.tone === "warn" && s.title.startsWith("채워야") && (
              <p className="note">이 직군은 공식 원문에서 수치를 확정하지 못했어요. 재단 분야별 기준 표를 꼭 확인하세요.</p>
            )}
            <ul className={isDocs ? "checks" : undefined}>
              {s.items.map((item, i) => {
                const id = `${s.title}-${i}`;
                return isDocs ? (
                  <li key={id} className="check">
                    <label>
                      <input type="checkbox" checked={!!done[id]} onChange={() => toggle(id)} />
                      <span>{item}</span>
                    </label>
                  </li>
                ) : (
                  <li key={id}>{item}</li>
                );
              })}
            </ul>
          </div>
        );
      })}
      </div>
      <div className="actions">
        <a className="btn-primary" href="https://www.kawfartist.kr" target="_blank" rel="noreferrer">
          신청하러 가기
        </a>
        <button className="link-btn" onClick={() => window.print()}>
          목록 인쇄하기
        </button>
      </div>
    </section>
  );
}
