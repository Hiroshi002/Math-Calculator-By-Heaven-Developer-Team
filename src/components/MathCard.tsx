"use client";

import React, { useState } from "react";
import { CalculatorData, Lang, uiTranslations } from "@/lib/math-data";

interface CardProps {
  calc: CalculatorData;
  index: number;
  showFormula: boolean;
  lang: Lang;
  onResult?: (item: {
    calcId: string;
    calcTitle: string;
    inputs: Record<string, string>;
    result: string;
    unit: string;
  }) => void;
  restorationData?: Record<string, string> | null;
}

function formatNum(n: number): string {
  if (!isFinite(n)) return "Infinity";
  const p = parseFloat(n.toPrecision(10));
  if (Number.isInteger(p)) return p.toLocaleString("en-US");
  return p.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 6 });
}

export const MathCard = React.memo(function MathCard({
  calc,
  index,
  showFormula,
  lang,
  onResult,
  restorationData,
}: CardProps) {
  const [inputs, setInputs] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    calc.vars.forEach(v => { if (v.def !== undefined) init[v.id] = String(v.def); });
    return init;
  });
  const [result, setResult] = useState<string | null>(null);
  const [multiResult, setMultiResult] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Restore from history
  React.useEffect(() => {
    if (restorationData) {
      setInputs(restorationData);
      setResult(null);
      setMultiResult(null);
      setError(null);
      setIsExpanded(true);
    }
  }, [restorationData]);

  const handleCalculate = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const parsed: Record<string, number> = {};
    const rawSaved: Record<string, string> = {};
    let hasError = false;

    for (const v of calc.vars) {
      let raw = (inputs[v.id] ?? (v.def !== undefined ? String(v.def) : "")).trim();
      rawSaved[v.id] = raw;

      raw = raw.replace(/,/g, "").replace(/\s/g, "");
      raw = raw.replace(/[−–—]/g, "-");
      raw = raw.replace(/[xX×*]?10\^/g, "e");
      raw = raw.replace(/[xX×*]10/g, "e");
      raw = raw.replace(/[^0-9.eE+\-]/g, "");

      const val = Number(raw);
      if (raw === "" || isNaN(val)) {
        hasError = true;
        break;
      }
      parsed[v.id] = val;
    }

    if (hasError) {
      setError(lang === 'th' ? "ข้อมูลผิดพลาด" : "Invalid input");
      setResult(null);
      setMultiResult(null);
      return;
    }

    if (calc.chk) {
      for (const key of calc.chk) {
        if (parsed[key] === 0) {
          setError(lang === 'th' ? "หารด้วยศูนย์ไม่ได้" : "Div by 0");
          setResult(null);
          setMultiResult(null);
          return;
        }
      }
    }

    try {
      const res = calc.fn(parsed);
      setError(null);

      if (typeof res === "object" && res !== null) {
        setMultiResult(res as Record<string, number>);
        setResult(null);
        const firstKey = Object.keys(res)[0];
        const firstVal = formatNum((res as Record<string, number>)[firstKey]);
        if (onResult) {
          onResult({ calcId: calc.id, calcTitle: calc.title[lang], inputs: rawSaved, result: firstVal, unit: calc.unit });
        }
      } else {
        const val = res as number;
        const formatted = formatNum(val);
        setResult(formatted);
        setMultiResult(null);
        if (onResult) {
          onResult({ calcId: calc.id, calcTitle: calc.title[lang], inputs: rawSaved, result: formatted, unit: calc.unit });
        }
      }
    } catch (e) {
      setError(lang === 'th' ? "คำนวณผิดพลาด" : "Calc error");
    }
  };

  const handleReset = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const init: Record<string, string> = {};
    calc.vars.forEach(v => { if (v.def !== undefined) init[v.id] = String(v.def); });
    setInputs(init);
    setResult(null);
    setMultiResult(null);
    setError(null);
  };

  const hasOutput = result !== null || multiResult !== null || error !== null;

  // Subject color mapping for CSS variables
  const getSubjColor = () => {
    switch (calc.subject) {
      case 'geometry': return 'var(--sub-geo)';
      case 'algebra': case 'numbers': return 'var(--sub-alg)';
      case 'statistics': return 'var(--sub-stats)';
      case 'calculus': return 'var(--sub-calc)';
      case 'logic': return 'var(--sub-logic)';
      case 'physics': return 'var(--sub-phys)';
      default: return 'var(--primary)';
    }
  };

  return (
    <div
      className={`premium-tile ${isExpanded ? "expanded" : ""}`}
      style={{ 
        animationDelay: `${(index % 15) * 0.05}s`,
        ["--subj-color" as any]: getSubjColor()
      }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="tile-header-wrap">
        <div className="p-icon-box">
          <i className={`fa-solid ${calc.icon}`}></i>
        </div>
        
        <div className="tile-info">
          <div className="tile-cat-p">{calc.cat[lang]}</div>
          <div className="tile-title-p">{calc.title[lang]}</div>
        </div>

        <div className="tile-action-icon">
          <i className="fa-solid fa-chevron-down"></i>
        </div>
      </div>

      {/* Expanded Area */}
      <div className="p-expand-content" onClick={e => e.stopPropagation()}>
        {showFormula && (
          <div className="p-formula-box">
            {calc.fStr}
          </div>
        )}

        <div className="p-input-grid">
          {calc.vars.map(v => (
            <div key={v.id} className="p-input-group">
              <label>
                {v.label[lang]} {v.u && `(${v.u})`}
              </label>
              <input
                type="text"
                className="p-input"
                placeholder={v.placeholder?.[lang] ?? (v.def !== undefined ? String(v.def) : "")}
                value={inputs[v.id] ?? ""}
                onChange={e => {
                  setInputs({ ...inputs, [v.id]: e.target.value });
                  setResult(null);
                  setMultiResult(null);
                  setError(null);
                }}
                onKeyDown={e => { if (e.key === "Enter") handleCalculate(); }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 24 }}>
          <button className="p-calc-btn" onClick={() => handleCalculate()} style={{ marginTop: 0 }}>
            <i className="fa-solid fa-calculator" style={{ marginRight: 8 }}></i>
            {uiTranslations.calculate[lang]}
          </button>
          <button 
            className="p-calc-btn" 
            onClick={() => handleReset()} 
            style={{ marginTop: 0, background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)", boxShadow: "none" }}
          >
            <i className="fa-solid fa-rotate-right" style={{ marginRight: 8 }}></i>
            {uiTranslations.reset[lang]}
          </button>
        </div>

        {/* Results */}
        {hasOutput && (
          <div className="p-result-area">
            {error ? (
              <div style={{ color: "#ef4444", fontSize: 13, background: "rgba(239, 68, 68, 0.1)", padding: 12, borderRadius: 10 }}>
                 {error}
              </div>
            ) : multiResult ? (
              <div style={{ display: "grid", gap: 12 }}>
                {Object.entries(multiResult).map(([key, val]) => (
                  <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: 13, fontWeight: 500 }}>{calc.resultLabels?.[key]?.[lang] ?? key}</span>
                    <span style={{ fontWeight: 800, color: "var(--primary)", fontSize: "1.1rem" }}>{formatNum(val)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="p-result-main">{result}</span>
                <span style={{ color: "var(--text-dim)", fontSize: 13, marginLeft: 8 }}>{calc.unit}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
});
