"use client";

import React from "react";
import { uiTranslations, Lang } from "@/lib/math-data";

interface HistoryItem {
  id: string;
  calcId: string;
  calcTitle: string;
  inputs: Record<string, string>;
  result: string;
  unit: string;
  ts: number;
}

interface HistorySidebarProps {
  show: boolean;
  onClose: () => void;
  lang: Lang;
  history: HistoryItem[];
  onRestore: (item: HistoryItem) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onClearAll: () => void;
}

export function HistorySidebar({
  show,
  onClose,
  lang,
  history,
  onRestore,
  onDelete,
  onClearAll
}: HistorySidebarProps) {
  return (
    <div className={`history-sidebar p-glass ${show ? "open" : "closed"}`} style={{ 
      position: "fixed", top: 0, right: 0, height: "100vh", width: 400, transform: show ? "translateX(0)" : "translateX(105%)", 
      transition: "0.6s cubic-bezier(0.4, 0, 0.2, 1)", zIndex: 2500, padding: 40
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
        <div style={{ fontWeight: 800, fontSize: "1.4rem", fontFamily: "var(--font-title)" }}>
          <i className="fa-solid fa-clock-rotate-left" style={{ marginRight: 15, color: "var(--primary)" }}></i> 
          {uiTranslations.history[lang]}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {history.length > 0 && (
            <button 
              onClick={onClearAll}
              style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)", color: "#ef4444", cursor: "pointer", padding: "8px 12px", borderRadius: 10, fontSize: 11, fontWeight: 800 }}
            >
              <i className="fa-solid fa-trash-sweep" style={{ marginRight: 6 }}></i>
              {uiTranslations.clearAll[lang]}
            </button>
          )}
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", color: "#fff", cursor: "pointer", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, maxHeight: "calc(100vh - 150px)", overflowY: "auto", paddingRight: 8 }}>
        {history.length === 0 ? (
          <div style={{ textAlign: "center", color: "var(--text-dim)", marginTop: 60, opacity: 0.5 }}>
            <i className="fa-solid fa-ghost" style={{ fontSize: 50, marginBottom: 20 }}></i>
            <p style={{ fontWeight: 600 }}>{uiTranslations.noHistory[lang]}</p>
          </div>
        ) : (
          history.map(item => (
            <div key={item.id} onClick={() => onRestore(item)} style={{ background: "rgba(255,255,255,0.03)", padding: 20, borderRadius: 16, cursor: "pointer", border: "1px solid var(--border)", position: "relative", transition: "0.3s" }} className="history-item">
               <div style={{ fontSize: 11, color: "var(--primary)", fontWeight: 800, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{item.calcTitle}</div>
               <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#fff" }}>{item.result} <span style={{ fontSize: 13, color: "var(--text-dim)", fontWeight: 400 }}>{item.unit}</span></div>
               <button onClick={e => onDelete(item.id, e)} style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer" }}>
                 <i className="fa-solid fa-trash-can" style={{ fontSize: 13 }}></i>
               </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
