"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { CalculatorCard } from '../CalculatorCard';

export const Pythagoras = () => {
  const { t } = useLanguage();
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    if (a && b) setResult(`c = ${Math.sqrt(Math.pow(Number(a), 2) + Math.pow(Number(b), 2)).toFixed(4)}`);
    else if (a && c) setResult(`b = ${Math.sqrt(Math.pow(Number(c), 2) - Math.pow(Number(a), 2)).toFixed(4)}`);
    else if (b && c) setResult(`a = ${Math.sqrt(Math.pow(Number(c), 2) - Math.pow(Number(b), 2)).toFixed(4)}`);
  };

  return (
    <CalculatorCard title={t.pythagoras} icon="📐">
      <div className="formula-box">a² + b² = c²</div>
      <div className="hint-text">Fill two sides — leave the unknown one blank</div>
      <input className="input-field" type="number" placeholder="Side a" value={a} onChange={(e) => setA(e.target.value)} />
      <input className="input-field" type="number" placeholder="Side b" value={b} onChange={(e) => setB(e.target.value)} />
      <input className="input-field" type="number" placeholder="Hypotenuse c" value={c} onChange={(e) => setC(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-box">
          <div className="result-label">{t.result}</div>
          <div className="result-value">{result}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const SurfaceAreaVolume = () => {
  const { t } = useLanguage();
  const [shape, setShape] = useState<'cube' | 'sphere' | 'cylinder'>('cube');
  const [r, setR] = useState('');
  const [h, setH] = useState('');
  const [results, setResults] = useState<{ sa: number; v: number } | null>(null);

  const calculate = () => {
    let sa = 0, v = 0;
    const rv = Number(r), hv = Number(h);
    if (shape === 'cube') { sa = 6 * rv * rv; v = rv ** 3; }
    else if (shape === 'sphere') { sa = 4 * Math.PI * rv * rv; v = (4 / 3) * Math.PI * rv ** 3; }
    else { sa = 2 * Math.PI * rv * (rv + hv); v = Math.PI * rv * rv * hv; }
    setResults({ sa, v });
  };

  const formulaMap = {
    cube: 'SA = 6s² | V = s³',
    sphere: 'SA = 4πr² | V = ⁴⁄₃πr³',
    cylinder: 'SA = 2πr(r+h) | V = πr²h',
  };

  return (
    <CalculatorCard title={t.surfaceAreaVolume} icon="📦">
      <div className="btn-group">
        {(['cube', 'sphere', 'cylinder'] as const).map((s) => (
          <button key={s} onClick={() => { setShape(s); setResults(null); }} className={`tab-btn${shape === s ? ' active' : ''}`}>
            {s === 'cube' ? '⬜ CUBE' : s === 'sphere' ? '⚽ SPHERE' : '🔵 CYLINDER'}
          </button>
        ))}
      </div>
      <div className="formula-box">{formulaMap[shape]}</div>
      <input className="input-field" type="number" placeholder={shape === 'cube' ? 'Side (s)' : 'Radius (r)'} value={r} onChange={(e) => setR(e.target.value)} />
      {shape === 'cylinder' && <input className="input-field" type="number" placeholder="Height (h)" value={h} onChange={(e) => setH(e.target.value)} />}
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {results && (
        <div className="result-grid result-grid-2">
          <div className="result-cell">
            <div className="result-cell-label">Surface Area</div>
            <div className="result-cell-value c-blue">{results.sa.toFixed(2)}</div>
          </div>
          <div className="result-cell">
            <div className="result-cell-label">Volume</div>
            <div className="result-cell-value c-purple">{results.v.toFixed(2)}</div>
          </div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const LinearEquations = () => {
  const { t } = useLanguage();
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    if (!Number(a)) { setResult('No solution (a = 0)'); return; }
    setResult(`x = ${(-Number(b) / Number(a)).toFixed(4)}`);
  };

  return (
    <CalculatorCard title={t.linearEquations} icon="🔣">
      <div className="formula-box">ax + b = 0  →  x = −b/a</div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="a" value={a} onChange={(e) => setA(e.target.value)} />
        <span className="input-label">x  +</span>
        <input className="input-field" type="number" placeholder="b" value={b} onChange={(e) => setB(e.target.value)} />
        <span className="input-label">= 0</span>
      </div>
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-box">
          <div className="result-label">{t.result}</div>
          <div className="result-value">{result}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const BasicStats = () => {
  const { t } = useLanguage();
  const [nums, setNums] = useState('');
  const [res, setRes] = useState<{ mean: number; median: number; mode: string; range: number } | null>(null);

  const calculate = () => {
    const arr = nums.split(',').map((n) => Number(n.trim())).filter((n) => !isNaN(n)).sort((a, b) => a - b);
    if (!arr.length) return;
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    const mid = Math.floor(arr.length / 2);
    const median = arr.length % 2 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
    const range = arr[arr.length - 1] - arr[0];
    const freq: Record<number, number> = {};
    arr.forEach((n) => { freq[n] = (freq[n] || 0) + 1; });
    const maxF = Math.max(...Object.values(freq));
    const modes = Object.keys(freq).filter((k) => freq[Number(k)] === maxF).join(', ');
    setRes({ mean, median, mode: modes, range });
  };

  return (
    <CalculatorCard title={t.statsBasic} icon="📊">
      <div className="hint-text">Enter comma-separated values (e.g. 1, 2, 2, 3, 4)</div>
      <input className="input-field" placeholder="1, 2, 2, 3, 4" value={nums} onChange={(e) => setNums(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {res && (
        <div className="result-grid result-grid-2" style={{ rowGap: 8 }}>
          <div className="result-cell"><div className="result-cell-label">Mean</div><div className="result-cell-value c-blue">{res.mean.toFixed(2)}</div></div>
          <div className="result-cell"><div className="result-cell-label">Median</div><div className="result-cell-value c-purple">{res.median}</div></div>
          <div className="result-cell"><div className="result-cell-label">Mode</div><div className="result-cell-value c-pink">{res.mode}</div></div>
          <div className="result-cell"><div className="result-cell-label">Range</div><div className="result-cell-value c-green">{res.range}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};
