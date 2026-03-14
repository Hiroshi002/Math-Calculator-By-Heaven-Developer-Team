"use client";

import React from "react";
import { uiTranslations, Lang } from "@/lib/math-data";

interface InfoModalProps {
  show: boolean;
  onClose: () => void;
  lang: Lang;
}

export function InfoModal({ show, onClose, lang }: InfoModalProps) {
  if (!show) return null;

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(10px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div className="p-glass" style={{ width: "100%", maxWidth: 550, borderRadius: 24, padding: 50, border: "1px solid var(--border)", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--font-title)" }}>{uiTranslations.info[lang]}</div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", color: "#fff", cursor: "pointer", width: 40, height: 40, borderRadius: "50%" }}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: 24, fontSize: "1.05rem" }}>{uiTranslations.sciNote[lang]}</p>
        <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: 20, borderRadius: 16, border: "1px solid var(--border)", marginBottom: 30 }}>
           <code style={{ fontSize: "1.1rem", color: "var(--primary)", fontWeight: 700 }}>200x10^9, 8e-6, 5*10^3</code>
        </div>
        <p style={{ fontSize: 14, color: "var(--text-dim)", display: "flex", alignItems: "center", gap: 10 }}>
          <i className="fa-solid fa-circle-info" style={{ color: "var(--primary)" }}></i>
          {uiTranslations.autoConvert[lang]}
        </p>
      </div>
    </div>
  );
}
