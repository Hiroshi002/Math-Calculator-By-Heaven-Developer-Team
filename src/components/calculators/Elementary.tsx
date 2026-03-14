"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { CalculatorCard } from '../CalculatorCard';

export const Geometry2D = () => {
  const { t } = useLanguage();
  const [shape, setShape] = useState<'square' | 'circle' | 'triangle'>('square');
  const [inputs, setInputs] = useState({ side: '', radius: '', base: '', height: '' });
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    let res = 0;
    if (shape === 'square') res = Math.pow(Number(inputs.side), 2);
    else if (shape === 'circle') res = Math.PI * Math.pow(Number(inputs.radius), 2);
    else if (shape === 'triangle') res = 0.5 * Number(inputs.base) * Number(inputs.height);
    setResult(res);
  };

  const formulaMap = {
    square: 'A = s²',
    circle: 'A = πr²',
    triangle: 'A = ½ × b × h',
  };

  return (
    <CalculatorCard title={t.geometry2D} icon="📐">
      <div className="btn-group">
        {(['square', 'circle', 'triangle'] as const).map((s) => (
          <button key={s} onClick={() => { setShape(s); setResult(null); }} className={`tab-btn${shape === s ? ' active' : ''}`}>
            {s === 'square' ? '■ SQUARE' : s === 'circle' ? '● CIRCLE' : '▲ TRIANGLE'}
          </button>
        ))}
      </div>
      <div className="formula-box">{formulaMap[shape]}</div>

      {shape === 'square' && <input className="input-field" type="number" placeholder="Side length (s)" value={inputs.side} onChange={(e) => setInputs({ ...inputs, side: e.target.value })} />}
      {shape === 'circle' && <input className="input-field" type="number" placeholder="Radius (r)" value={inputs.radius} onChange={(e) => setInputs({ ...inputs, radius: e.target.value })} />}
      {shape === 'triangle' && (
        <>
          <input className="input-field" type="number" placeholder="Base (b)" value={inputs.base} onChange={(e) => setInputs({ ...inputs, base: e.target.value })} />
          <input className="input-field" type="number" placeholder="Height (h)" value={inputs.height} onChange={(e) => setInputs({ ...inputs, height: e.target.value })} />
        </>
      )}
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result !== null && (
        <div className="result-box">
          <div className="result-label">{t.result} — Area</div>
          <div className="result-value">{result.toLocaleString(undefined, { maximumFractionDigits: 4 })}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const Percentage = () => {
  const { t } = useLanguage();
  const [pct, setPct] = useState('');
  const [val, setVal] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => setResult((Number(pct) / 100) * Number(val));

  return (
    <CalculatorCard title={t.percentage} icon="💯">
      <div className="formula-box">Result = (P ÷ 100) × Value</div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="Percent (%)" value={pct} onChange={(e) => setPct(e.target.value)} />
        <span className="input-label">of</span>
        <input className="input-field" type="number" placeholder="Value" value={val} onChange={(e) => setVal(e.target.value)} />
      </div>
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result !== null && (
        <div className="result-box">
          <div className="result-label">{t.result}</div>
          <div className="result-value">{result.toLocaleString()}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const DistanceSpeedTime = () => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'d' | 's' | 't'>('d');
  const [v1, setV1] = useState('');
  const [v2, setV2] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const a = Number(v1), b = Number(v2);
    if (mode === 'd') setResult(a * b);
    else if (mode === 's') setResult(a / b);
    else setResult(a / b);
  };

  const labels: Record<string, { v1: string; v2: string; formula: string }> = {
    d: { v1: 'Speed (v)', v2: 'Time (t)', formula: 'd = v × t' },
    s: { v1: 'Distance (d)', v2: 'Time (t)', formula: 'v = d ÷ t' },
    t: { v1: 'Distance (d)', v2: 'Speed (v)', formula: 't = d ÷ v' },
  };
  const l = labels[mode];

  return (
    <CalculatorCard title={t.distanceSpeedTime} icon="🚀">
      <div className="btn-group">
        {(['d', 's', 't'] as const).map((m) => (
          <button key={m} onClick={() => { setMode(m); setResult(null); }} className={`tab-btn${mode === m ? ' active' : ''}`}>
            {m === 'd' ? '📍 DIST' : m === 's' ? '⚡ SPEED' : '⏱ TIME'}
          </button>
        ))}
      </div>
      <div className="formula-box">{l.formula}</div>
      <input className="input-field" type="number" placeholder={l.v1} value={v1} onChange={(e) => setV1(e.target.value)} />
      <input className="input-field" type="number" placeholder={l.v2} value={v2} onChange={(e) => setV2(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result !== null && (
        <div className="result-box">
          <div className="result-label">{t.result} — {mode === 'd' ? 'Distance' : mode === 's' ? 'Speed' : 'Time'}</div>
          <div className="result-value">{result}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const GCD_LCM = () => {
  const { t } = useLanguage();
  const [nums, setNums] = useState('');
  const [results, setResults] = useState<{ gcd: number; lcm: number } | null>(null);

  const gcd = (a: number, b: number): number => (!b ? a : gcd(b, a % b));
  const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

  const calculate = () => {
    const arr = nums.split(',').map((n) => parseInt(n.trim())).filter((n) => !isNaN(n));
    if (arr.length < 2) return;
    let g = arr[0], l = arr[0];
    for (let i = 1; i < arr.length; i++) { g = gcd(g, arr[i]); l = lcm(l, arr[i]); }
    setResults({ gcd: g, lcm: l });
  };

  return (
    <CalculatorCard title={t.gcdLcm} icon="#️⃣">
      <div className="hint-text">Enter comma-separated integers (e.g. 12, 18, 24)</div>
      <input className="input-field" placeholder="12, 18, 24" value={nums} onChange={(e) => setNums(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {results && (
        <div className="result-grid result-grid-2">
          <div className="result-cell">
            <div className="result-cell-label">GCD (ห.ร.ม.)</div>
            <div className="result-cell-value c-blue">{results.gcd}</div>
          </div>
          <div className="result-cell">
            <div className="result-cell-label">LCM (ค.ร.น.)</div>
            <div className="result-cell-value c-purple">{results.lcm}</div>
          </div>
        </div>
      )}
    </CalculatorCard>
  );
};
