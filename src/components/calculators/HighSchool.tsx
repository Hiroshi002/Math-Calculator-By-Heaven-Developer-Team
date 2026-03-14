"use client";

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { CalculatorCard } from '../CalculatorCard';

export const TrigFunctions = () => {
  const { t } = useLanguage();
  const [angle, setAngle] = useState('');
  const [unit, setUnit] = useState<'deg' | 'rad'>('deg');
  const [res, setRes] = useState<{ sin: number; cos: number; tan: string } | null>(null);

  const calculate = () => {
    let a = Number(angle);
    if (unit === 'deg') a = a * (Math.PI / 180);
    const tanVal = Math.tan(a);
    setRes({
      sin: Math.sin(a),
      cos: Math.cos(a),
      tan: Math.abs(tanVal) > 1e6 ? '∞' : tanVal.toFixed(6),
    });
  };

  return (
    <CalculatorCard title={t.trigFunctions} icon="📈">
      <div className="formula-box">sin θ | cos θ | tan θ</div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="Angle (θ)" value={angle} onChange={(e) => setAngle(e.target.value)} />
        <select className="select-field" value={unit} onChange={(e) => setUnit(e.target.value as any)}>
          <option value="deg">DEG</option>
          <option value="rad">RAD</option>
        </select>
      </div>
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {res && (
        <div className="result-grid result-grid-3">
          <div className="result-cell"><div className="result-cell-label">sin</div><div className="result-cell-value c-blue">{res.sin.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">cos</div><div className="result-cell-value c-purple">{res.cos.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">tan</div><div className="result-cell-value c-pink">{res.tan}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const ExpLog = () => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'log' | 'exp'>('log');
  const [base, setBase] = useState('10');
  const [val, setVal] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    if (mode === 'log') setResult(Math.log(Number(val)) / Math.log(Number(base)));
    else setResult(Math.pow(Number(base), Number(val)));
  };

  return (
    <CalculatorCard title={t.expLog} icon="📉">
      <div className="btn-group">
        <button className={`tab-btn${mode === 'log' ? ' active' : ''}`} onClick={() => { setMode('log'); setResult(null); }}>📋 LOG</button>
        <button className={`tab-btn${mode === 'exp' ? ' active' : ''}`} onClick={() => { setMode('exp'); setResult(null); }}>🔺 EXP</button>
      </div>
      <div className="formula-box">{mode === 'log' ? `log_b(x) = ln(x)/ln(b)` : 'y = b^x'}</div>
      <div className="input-row">
        <span className="input-label">{mode === 'log' ? 'Base (b)' : 'Base (b)'}</span>
        <input className="input-field" type="number" placeholder="Base" value={base} onChange={(e) => setBase(e.target.value)} />
      </div>
      <input className="input-field" type="number" placeholder={mode === 'log' ? 'Argument (x)' : 'Exponent (x)'} value={val} onChange={(e) => setVal(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result !== null && (
        <div className="result-box">
          <div className="result-label">{t.result}</div>
          <div className="result-value">{result.toFixed(6)}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const SequencesSeries = () => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'arith' | 'geo'>('arith');
  const [a1, setA1] = useState('');
  const [d, setD] = useState('');
  const [n, setN] = useState('');
  const [result, setResult] = useState<{ an: number; sn: number } | null>(null);

  const calculate = () => {
    const a = Number(a1), nd = Number(d), nn = Number(n);
    if (mode === 'arith') {
      const an = a + (nn - 1) * nd;
      const sn = (nn / 2) * (2 * a + (nn - 1) * nd);
      setResult({ an, sn });
    } else {
      const an = a * Math.pow(nd, nn - 1);
      const sn = nd === 1 ? a * nn : a * (1 - Math.pow(nd, nn)) / (1 - nd);
      setResult({ an, sn });
    }
  };

  return (
    <CalculatorCard title={t.sequencesSeries} icon="🔢">
      <div className="btn-group">
        <button className={`tab-btn${mode === 'arith' ? ' active' : ''}`} onClick={() => { setMode('arith'); setResult(null); }}>ARITHMETIC</button>
        <button className={`tab-btn${mode === 'geo' ? ' active' : ''}`} onClick={() => { setMode('geo'); setResult(null); }}>GEOMETRIC</button>
      </div>
      <div className="formula-box">{mode === 'arith' ? 'aₙ = a₁ + (n−1)d | Sₙ = n/2(2a₁ + (n−1)d)' : 'aₙ = a₁·rⁿ⁻¹ | Sₙ = a₁(1−rⁿ)/(1−r)'}</div>
      <input className="input-field" type="number" placeholder="First term (a₁)" value={a1} onChange={(e) => setA1(e.target.value)} />
      <input className="input-field" type="number" placeholder={mode === 'arith' ? 'Common difference (d)' : 'Common ratio (r)'} value={d} onChange={(e) => setD(e.target.value)} />
      <input className="input-field" type="number" placeholder="Term number (n)" value={n} onChange={(e) => setN(e.target.value)} />
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-grid result-grid-2">
          <div className="result-cell"><div className="result-cell-label">aₙ (Term)</div><div className="result-cell-value c-blue">{result.an.toFixed(4)}</div></div>
          <div className="result-cell"><div className="result-cell-label">Sₙ (Sum)</div><div className="result-cell-value c-purple">{result.sn.toFixed(4)}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const MatrixCalc = () => {
  const { t } = useLanguage();
  const [m, setM] = useState([['', ''], ['', '']]);
  const [result, setResult] = useState<{ det: number; trace: number } | null>(null);

  const calc = () => {
    const a = Number(m[0][0]), b = Number(m[0][1]), c = Number(m[1][0]), d = Number(m[1][1]);
    setResult({ det: a * d - b * c, trace: a + d });
  };

  const update = (i: number, j: number, v: string) => {
    const n = m.map((r) => [...r]);
    n[i][j] = v;
    setM(n);
  };

  return (
    <CalculatorCard title={t.matricesVectors} icon="📋">
      <div className="formula-box">2×2 Matrix: det(A) = ad − bc</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, maxWidth: 180, margin: '0 auto' }}>
        {m.map((row, i) => row.map((v, j) => (
          <input key={`${i}${j}`} className="input-field" type="number" value={v} onChange={(e) => update(i, j, e.target.value)} style={{ textAlign: 'center' }} />
        )))}
      </div>
      <button onClick={calc} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-grid result-grid-2">
          <div className="result-cell"><div className="result-cell-label">Determinant</div><div className="result-cell-value c-blue">{result.det}</div></div>
          <div className="result-cell"><div className="result-cell-label">Trace</div><div className="result-cell-value c-purple">{result.trace}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const Probability = () => {
  const { t } = useLanguage();
  const [n, setN] = useState('');
  const [r, setR] = useState('');
  const [result, setResult] = useState<{ npr: number; ncr: number } | null>(null);

  const fact = (x: number): number => (x <= 1 ? 1 : x * fact(x - 1));

  const calculate = () => {
    const N = Number(n), R = Number(r);
    if (N < R || N > 20) return;
    const npr = fact(N) / fact(N - R);
    setResult({ npr, ncr: npr / fact(R) });
  };

  return (
    <CalculatorCard title={t.probability} icon="🎲">
      <div className="formula-box">P(n,r) = n! / (n−r)! | C(n,r) = n! / (r!(n−r)!)</div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="n (total items)" value={n} onChange={(e) => setN(e.target.value)} />
        <input className="input-field" type="number" placeholder="r (chosen)" value={r} onChange={(e) => setR(e.target.value)} />
      </div>
      <div className="hint-text">Max n = 20 (factorial limit)</div>
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-grid result-grid-2">
          <div className="result-cell"><div className="result-cell-label">P(n,r) — Permutations</div><div className="result-cell-value c-blue">{result.npr.toLocaleString()}</div></div>
          <div className="result-cell"><div className="result-cell-label">C(n,r) — Combinations</div><div className="result-cell-value c-purple">{result.ncr.toLocaleString()}</div></div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const BasicCalculus = () => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'deriv' | 'defint'>('deriv');
  const [coeff, setCoeff] = useState('');
  const [exp, setExp] = useState('');
  const [x, setX] = useState('');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    const c = Number(coeff), e = Number(exp);
    if (mode === 'deriv') {
      const newC = c * e, newE = e - 1;
      setResult(`d/dx [${c}x^${e}] = ${newC}x^${newE}  at x=${x}: ${newC * Math.pow(Number(x), newE)}`);
    } else {
      const integrate = (xi: number) => (c / (e + 1)) * Math.pow(xi, e + 1);
      setResult(`∫[${a} to ${b}] ${c}x^${e} dx = ${(integrate(Number(b)) - integrate(Number(a))).toFixed(4)}`);
    }
  };

  return (
    <CalculatorCard title={t.calculusBasic} icon="∫">
      <div className="btn-group">
        <button className={`tab-btn${mode === 'deriv' ? ' active' : ''}`} onClick={() => { setMode('deriv'); setResult(null); }}>d/dx DERIVATIVE</button>
        <button className={`tab-btn${mode === 'defint' ? ' active' : ''}`} onClick={() => { setMode('defint'); setResult(null); }}>∫ INTEGRAL</button>
      </div>
      <div className="formula-box">{mode === 'deriv' ? 'd/dx [cx^n] = cnx^(n−1)' : '∫cxⁿdx = c/(n+1)·xⁿ⁺¹ + C'}</div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="Coefficient (c)" value={coeff} onChange={(e) => setCoeff(e.target.value)} />
        <span className="input-label">·  x^</span>
        <input className="input-field" type="number" placeholder="Power (n)" value={exp} onChange={(e) => setExp(e.target.value)} />
      </div>
      {mode === 'deriv' && <input className="input-field" type="number" placeholder="Evaluate at x" value={x} onChange={(e) => setX(e.target.value)} />}
      {mode === 'defint' && (
        <div className="input-row">
          <input className="input-field" type="number" placeholder="Lower bound (a)" value={a} onChange={(e) => setA(e.target.value)} />
          <input className="input-field" type="number" placeholder="Upper bound (b)" value={b} onChange={(e) => setB(e.target.value)} />
        </div>
      )}
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-box">
          <div className="result-label">{t.result}</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#4facfe', wordBreak: 'break-word' }}>{result}</div>
        </div>
      )}
    </CalculatorCard>
  );
};

export const ComplexNumbers = () => {
  const { t } = useLanguage();
  const [re1, setRe1] = useState('');
  const [im1, setIm1] = useState('');
  const [re2, setRe2] = useState('');
  const [im2, setIm2] = useState('');
  const [op, setOp] = useState<'+' | '-' | '×'>( '+');
  const [result, setResult] = useState<{ re: number; im: number } | null>(null);

  const calculate = () => {
    const a = Number(re1), b = Number(im1), c = Number(re2), d = Number(im2);
    if (op === '+') setResult({ re: a + c, im: b + d });
    else if (op === '-') setResult({ re: a - c, im: b - d });
    else setResult({ re: a * c - b * d, im: a * d + b * c });
  };

  const fmt = (re: number, im: number) => `${re} ${im >= 0 ? '+' : '-'} ${Math.abs(im)}i`;

  return (
    <CalculatorCard title={t.complexNumbers} icon="🔮">
      <div className="formula-box">(a + bi) ⊕ (c + di)</div>
      <div className="hint-text">Enter real and imaginary parts</div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="a (real)" value={re1} onChange={(e) => setRe1(e.target.value)} />
        <span className="input-label">+</span>
        <input className="input-field" type="number" placeholder="b (imag)" value={im1} onChange={(e) => setIm1(e.target.value)} />
        <span className="input-label">i</span>
      </div>
      <div className="btn-group">
        {(['+', '-', '×'] as const).map((o) => (
          <button key={o} className={`tab-btn${op === o ? ' active' : ''}`} onClick={() => { setOp(o); setResult(null); }}>{o}</button>
        ))}
      </div>
      <div className="input-row">
        <input className="input-field" type="number" placeholder="c (real)" value={re2} onChange={(e) => setRe2(e.target.value)} />
        <span className="input-label">+</span>
        <input className="input-field" type="number" placeholder="d (imag)" value={im2} onChange={(e) => setIm2(e.target.value)} />
        <span className="input-label">i</span>
      </div>
      <button onClick={calculate} className="calc-btn">{t.calculate}</button>
      {result && (
        <div className="result-box">
          <div className="result-label">{t.result}</div>
          <div className="result-value" style={{ fontSize: 20 }}>{fmt(result.re, result.im)}</div>
        </div>
      )}
    </CalculatorCard>
  );
};
