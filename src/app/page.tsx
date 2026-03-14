"use client";

import React, { useState, useMemo, useEffect } from "react";
import { data, uiTranslations, Lang } from "@/lib/math-data";
import { MathCard } from "@/components/MathCard";
import { LoadingScreen } from "@/components/LoadingScreen";
import { HeroSection } from "@/components/HeroSection";
import { LevelFilter } from "@/components/LevelFilter";
import { HistorySidebar } from "@/components/HistorySidebar";
import { InfoModal } from "@/components/InfoModal";
import { LanguageDropdown } from "@/components/LanguageDropdown";

interface HistoryItem {
  id: string;
  calcId: string;
  calcTitle: string;
  inputs: Record<string, string>;
  result: string;
  unit: string;
  ts: number;
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [showApp, setShowApp] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const [lang, setLang] = useState<Lang>('en');
  const [activeLevel, setActiveLevel] = useState<"all" | string>("all");
  const [search, setSearch] = useState("");
  const [showFormulas, setShowFormulas] = useState(true);
  const [showHistory, setShowHistory] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [restoration, setRestoration] = useState<Record<string, Record<string, string> | null>>({});
  const [showLangMenu, setShowLangMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("math_calc_history_v3");
      const savedLang = localStorage.getItem("math_calc_lang") as Lang;
      if (saved) setHistory(JSON.parse(saved));
      if (savedLang) setLang(savedLang);
      else setLang('en');
    } catch {}
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("math_calc_history_v3", JSON.stringify(history));
      localStorage.setItem("math_calc_lang", lang);
    }
  }, [history, lang, mounted]);

  const enterApp = () => {
    setFadeOut(true);
    setTimeout(() => setShowApp(true), 500);
  };

  const addToHistory = (item: Omit<HistoryItem, "id" | "ts">) => {
    setHistory(prev => [{ ...item, id: Math.random().toString(36).slice(2), ts: Date.now() }, ...prev].slice(0, 30));
  };

  const restoreItem = (item: HistoryItem) => {
    setRestoration(prev => ({ ...prev, [item.calcId]: item.inputs }));
    setShowHistory(false);
  };

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => prev.filter(i => i.id !== id));
  };

  const clearAllHistory = () => {
    if (window.confirm(uiTranslations.clearConfirm[lang])) {
      setHistory([]);
    }
  };

  const filtered = useMemo(() => {
    return data.filter(c => {
      const matchLevel = activeLevel === "all" || c.level === activeLevel;
      const q = search.toLowerCase();
      const matchSearch = !q || 
        c.title.th.toLowerCase().includes(q) || 
        c.title.en.toLowerCase().includes(q) || 
        c.title.jp.toLowerCase().includes(q) || 
        c.title.ch.toLowerCase().includes(q) || 
        c.cat.th.toLowerCase().includes(q) ||
        c.cat.en.toLowerCase().includes(q) ||
        c.cat.jp.toLowerCase().includes(q) ||
        c.cat.ch.toLowerCase().includes(q);
      return matchLevel && matchSearch;
    });
  }, [activeLevel, search]);

  if (!mounted) {
    return (
      <div style={{ position: "fixed", inset: 0, background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ padding: 40, background: "rgba(255,255,255,0.03)", borderRadius: 30, textAlign: "center", border: "1px solid rgba(255,255,255,0.05)" }}>
          <i className="fa-solid fa-calculator" style={{ fontSize: 40, color: "var(--primary)", opacity: 0.5 }}></i>
        </div>
      </div>
    );
  }

  if (!showApp) {
    return (
      <div style={fadeOut ? { opacity: 0, transition: "0.5s", pointerEvents: "none" } : {}}>
        <LoadingScreen onEnter={enterApp} lang={lang} />
      </div>
    );
  }

  return (
    <div className="app-wrapper" onClick={() => setShowLangMenu(false)}>
      <LanguageDropdown 
        lang={lang} 
        setLang={setLang} 
        showLangMenu={showLangMenu} 
        setShowLangMenu={setShowLangMenu} 
        isHidden={showHistory || showModal} 
      />

      <HeroSection lang={lang} search={search} setSearch={setSearch} />

      <LevelFilter lang={lang} activeLevel={activeLevel} setActiveLevel={setActiveLevel} />

      {/* ── Main Grid ── */}
      <div className="calc-grid-premium">
        {filtered.map((calc, i) => (
          <MathCard 
            key={calc.id}
            calc={calc}
            index={i}
            lang={lang}
            showFormula={showFormulas}
            onResult={addToHistory}
            restorationData={restoration[calc.id] ?? null}
          />
        ))}
      </div>

      {/* ── Footer Tools ── */}
      <div style={{ marginTop: 100, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, paddingBottom: 60 }}>
         <button className="level-card-sub" onClick={() => setShowFormulas(!showFormulas)} style={{ background: "transparent", border: "none", cursor: "pointer", color: showFormulas ? "var(--primary)" : "var(--text-dim)", fontWeight: 800 }}>
           <i className={`fa-solid ${showFormulas ? 'fa-eye-slash' : 'fa-eye'}`} style={{ marginRight: 8 }}></i>
           {showFormulas ? uiTranslations.hideFormula[lang] : uiTranslations.showFormula[lang]}
         </button>
         
         <div style={{ 
           marginTop: 40, 
           padding: "12px 24px", 
           borderRadius: "100px", 
           background: "rgba(255,255,255,0.03)", 
           border: "1px solid rgba(255,255,255,0.05)",
           fontSize: 10, 
           color: "var(--text-dim)", 
           fontWeight: 800, 
           letterSpacing: 4, 
           textTransform: "uppercase",
           display: "flex",
           alignItems: "center",
           gap: 12
         }}>
           <span style={{ opacity: 0.5 }}>Developed By</span>
           <span style={{ color: "var(--primary)", opacity: 1 }}>Heaven Developer Team</span>
         </div>
         <div style={{ 
            marginTop: 12, 
            padding: "8px 16px", 
            borderRadius: "100px", 
            background: "rgba(255,255,255,0.02)", 
            border: "1px solid rgba(255,255,255,0.03)",
            fontSize: 9, 
            color: "var(--text-dim)", 
            fontWeight: 800, 
            letterSpacing: 2, 
            textTransform: "uppercase",
            opacity: 0.6
          }}>
            Release v1.1.0
          </div>
      </div>

      <HistorySidebar 
        show={showHistory} 
        onClose={() => setShowHistory(false)} 
        lang={lang} 
        history={history} 
        onRestore={restoreItem} 
        onDelete={deleteItem} 
        onClearAll={clearAllHistory} 
      />

      {/* ── Floating Action Buttons ── */}
      <div style={{ position: "fixed", bottom: 40, right: 40, display: "flex", flexDirection: "column", gap: 20, zIndex: 1100 }}>
        <button 
          onClick={() => setShowHistory(true)}
          className="fab-orange"
          style={{ width: 64, height: 64, borderRadius: 20, border: "none", cursor: "pointer", position: "relative", fontSize: 24 }}
        >
          <i className="fa-solid fa-history"></i>
          {history.length > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: "#fff", color: "var(--primary)", width: 24, height: 24, borderRadius: "50%", fontSize: 11, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }}>{history.length}</span>}
        </button>
        <button 
          onClick={() => setShowModal(true)}
          style={{ width: 64, height: 64, borderRadius: 20, background: "var(--surface-opaque)", border: "1px solid var(--border)", color: "#fff", cursor: "pointer", boxShadow: "0 10px 30px rgba(0,0,0,0.3)", fontSize: 24 }}
        >
          <i className="fa-solid fa-circle-question"></i>
        </button>
      </div>

      <InfoModal show={showModal} onClose={() => setShowModal(false)} lang={lang} />

      <style jsx global>{`
        .history-sidebar::-webkit-scrollbar { width: 5px; }
        .history-sidebar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 10px; }
        .history-item:hover { background: var(--surface-hover) !important; transform: translateX(5px); }
      `}</style>
    </div>
  );
}
