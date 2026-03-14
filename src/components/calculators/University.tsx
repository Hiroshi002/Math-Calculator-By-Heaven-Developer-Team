"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { CalculatorCard } from '../CalculatorCard';

export const DiscreteMath = () => {
  const { t } = useLanguage();
  const [p, setP] = useState(true);
  const [q, setQ] = useState(true);

  const ops = [
    { sym: 'P ∧ Q', name: 'AND', val: p && q },
    { sym: 'P ∨ Q', name: 'OR', val: p || q },
    { sym: 'P ⊕ Q', name: 'XOR', val: p !== q },
    { sym: '¬P', name: 'NOT P', val: !p },
    { sym: 'P → Q', name: 'IMP', val: !p || q },
    { sym: 'P ↔ Q', name: 'BICONDITIONAL', val: p === q },
  ];

  return (
    <CalculatorCard title={t.discreteMath} icon="💡">
      <div className="hint-text">Toggle truth values of P and Q to see all logical operations</div>
      <div className="check-row">
        <label className="check-label">
          <input type="checkbox" checked={p} onChange={(e) => setP(e.target.checked)} />
          P = {p ? 'TRUE' : 'FALSE'}
        </label>
        <label className="check-label">
          <input type="checkbox" checked={q} onChange={(e) => setQ(e.target.checked)} />
          Q = {q ? 'TRUE' : 'FALSE'}
        </label>
      </div>
      <div className="result-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {ops.map((o) => (
          <div key={o.name} className="result-cell">
            <div className="result-cell-label">{o.sym} ({o.name})</div>
            <div className={`result-cell-value ${o.val ? 'c-green' : 'c-red'}`}>{o.val ? 'TRUE' : 'FALSE'}</div>
          </div>
        ))}
      </div>
    </CalculatorCard>
  );
};

export const LinearAlgebra = () => {
  const { t } = useLanguage();
  const [vA, setVA] = useState('1, 2, 3');
  const [vB, setVB] = useState('4, 5, 6');
  const [result, setResult] = useState<{ dot: number; magA: number; magB: number; angle: number } | null>(null);

  const calculate = () => {
    const a = vA.split(',').map((n) => Number(n.trim()));
    const b = vB.split(',').map((n) => Number(n.trim()));
    if (a.length !== b.length) return;
    const dot = a.reduce((s, v, i) => s + v * b[i], 0);
    const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
    const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
    const angle = (Math.acos(dot / (magA * magB)) * 180) / Math.PI;
    setResult({ dot, magA, magB, angle });
  };

  return (
    <CalculatorCard title={t.linearAlgebra} icon="↗️">
      <div className="formula-box">A · B = Σ(aᵢbᵢ) | θ = arccos(A·B / |A||B|)</div>
      <input className="input-field" placeholder="Vector A (e.g. 1, 2, 3)" value={vA} onChange={(e) => setVA(e.target.value)} />
      <input className="input-field" placeholder="Vector B (e.g. 4, 5, 6)" value={vB} onChange={(e) => setVB(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="result-cell"><div className="result-cell-label">Dot Product (A·B)</div><div className="result-cell-value c-blue">{result.dot.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">Angle (θ°)</div><div className="result-cell-value c-purple">{result.angle.toFixed(2)}°</div></div>
          <div className="result-cell"><div className="result-cell-label">|A| Magnitude</div><div className="result-cell-value c-pink">{result.magA.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">|B| Magnitude</div><div className="result-cell-value c-green">{result.magB.toFixed(4)}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const AdvancedCalculus = () => {
  const { t } = useLanguage();
  const [f, setF] = useState('');
  const [lower, setLower] = useState('');
  const [upper, setUpper] = useState('');
  const [steps, setSteps] = useState(1000);
  const [result, setResult] = useState<number | null>(null);

  // Numerical integration (Simpson's rule) for simple polynomials entered as ax^n 
  const calculate = () => {
    const match = f.match(/^(-?\d*\.?\d+)x\^(-?\d+)$/);
    if (!match) { setResult(NaN); return; }
    const c = Number(match[1]), e = Number(match[2]);
    if (e === -1) { setResult(c * (Math.log(Math.abs(Number(upper))) - Math.log(Math.abs(Number(lower))))); return; }
    const integrate = (x: number) => (c / (e + 1)) * Math.pow(x, e + 1);
    setResult(integrate(Number(upper)) - integrate(Number(lower)));
  };

  return (
    <CalculatorCard title={t.advancedCalculus} icon="🧠">
      <div className="formula-box">∫[a to b] cxⁿ dx  (e.g. 3x^2)</div>
      <div className="hint-text">Format: <code>cxⁿ</code> e.g. <code>2x^3</code> or <code>-x^1</code></div>
      <input className="input-field" placeholder="f(x) e.g. 3x^2" value={f} onChange={(e) => setF(e.target.value)} />
      <div className="input-row">
        <input className="input-field" type="number" placeholder="Lower bound (a)" value={lower} onChange={(e) => setLower(e.target.value)} />
        <input className="input-field" type="number" placeholder="Upper bound (b)" value={upper} onChange={(e) => setUpper(e.target.value)} />
      </div>
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result !== null && (
        <div className="result-box">
          <div className="result-label">Definite Integral Result</div>
          <div className="result-value">{isNaN(result) ? 'Invalid input' : result.toFixed(6)}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const AppliedStats = () => {
  const { t } = useLanguage();
  const [nums, setNums] = useState('');
  const [result, setResult] = useState<{ mean: number; variance: number; stddev: number; zscore: string } | null>(null);
  const [xVal, setXVal] = useState('');

  const calculate = () => {
    const arr = nums.split(',').map((n) => Number(n.trim())).filter((n) => !isNaN(n));
    if (arr.length < 2) return;
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const variance = arr.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / (arr.length - 1);
    const stddev = Math.sqrt(variance);
    const z = xVal ? ((Number(xVal) - mean) / stddev).toFixed(4) : 'N/A';
    setResult({ mean, variance, stddev, zscore: z });
  };

  return (
    <CalculatorCard title={t.appliedStats} icon="📊">
      <div className="hint-text">Enter comma-separated sample data</div>
      <input className="input-field" placeholder="e.g. 10, 20, 30, 25, 15" value={nums} onChange={(e) => setNums(e.target.value)} />
      <input className="input-field" type="number" placeholder="Optional: x value for Z-score" value={xVal} onChange={(e) => setXVal(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="result-cell"><div className="result-cell-label">Mean (x̄)</div><div className="result-cell-value c-blue">{result.mean.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">Variance (s²)</div><div className="result-cell-value c-purple">{result.variance.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">Std Dev (σ)</div><div className="result-cell-value c-pink">{result.stddev.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">Z-score</div><div className="result-cell-value c-green">{result.zscore}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};
