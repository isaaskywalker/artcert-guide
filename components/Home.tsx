"use client";

import { useEffect, useState } from "react";
import Finder from "@/components/Finder";
import Support from "@/components/Support";

type Mode = "cert" | "support";

export default function HomeSwitch() {
  const [mode, setMode] = useState<Mode>("cert");

  useEffect(() => {
    if (window.location.hash === "#support") setMode("support");
  }, []);

  const go = (m: Mode) => {
    setMode(m);
    history.replaceState(null, "", m === "support" ? "#support" : " ");
  };

  return (
    <>
      <div className="modes" role="tablist">
        <button role="tab" aria-selected={mode === "cert"} className={mode === "cert" ? "mode on" : "mode"} onClick={() => go("cert")}>
          <span className="mode-title">예술활동증명 준비</span>
          <span className="mode-sub">내 분야와 준비할 서류</span>
        </button>
        <button
          role="tab"
          aria-selected={mode === "support"}
          className={mode === "support" ? "mode on" : "mode"}
          onClick={() => go("support")}
        >
          <span className="mode-title">지원금·복지사업</span>
          <span className="mode-sub">얼마까지, 누가 받을 수 있는지</span>
        </button>
      </div>

      {mode === "cert" ? <Finder /> : <Support onCert={() => go("cert")} />}
    </>
  );
}
