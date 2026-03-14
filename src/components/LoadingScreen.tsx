"use client";

import React, { useState, useEffect } from "react";
import { uiTranslations, Lang } from "@/lib/math-data";

interface LoadingScreenProps {
  onEnter: () => void;
  lang: Lang;
}

export function LoadingScreen({ onEnter, lang }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("Initializing systems...");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cur = 0;
    const step = () => {
      cur += Math.random() * 0.8 + 0.2;
      if (cur >= 100) {
        setProgress(100);
        setText(lang === 'th' ? "ระบบพร้อมใช้งาน" : "Ready to Calculate");
        setTimeout(() => setDone(true), 400);
        return;
      }
      const p = Math.floor(cur);
      setProgress(p);
      if (p > 80) setText(lang === 'th' ? "กำลังเปิดหน้าแดชบอร์ด..." : "Launching Dashboard...");
      else if (p > 50) setText(lang === 'th' ? "กำลังซิงค์สูตรคณิตศาสตร์..." : "Syncing Math Modules...");
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [lang]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} className="p-loading-bg">
      <div className="loading-dots-bg" />
      <div style={{ position: "relative", textAlign: "center" }}>
        <div className="header-icon-premium">
          <i className="fa-solid fa-calculator"></i>
        </div>
        <h1 className="app-title" style={{ fontSize: "3rem" }}>Math Calculator<span className="dot">.</span></h1>
        <div style={{ width: 280, height: 2, background: "rgba(255,255,255,0.05)", borderRadius: 10, margin: "24px auto", overflow: "hidden" }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "var(--primary)", transition: "width 0.1s", boxShadow: "0 0 15px var(--primary)" }} />
        </div>
        <p style={{ color: "var(--text-dim)", fontSize: 11, textTransform: "uppercase", letterSpacing: 3, fontWeight: 800 }}>{text}</p>
        <button 
          className="p-calc-btn" 
          style={{ width: 160, marginTop: 40, opacity: done ? 1 : 0, transition: "0.6s cubic-bezier(0.4, 0, 0.2, 1)", transform: done ? "translateY(0)" : "translateY(10px)" }}
          onClick={onEnter}
        >
          {uiTranslations.explore[lang].toUpperCase()}
        </button>
      </div>
    </div>
  );
}
