'use client';

import { useState } from 'react';

function escapeHtml(str) {
  return str == null ? '' : String(str);
}

export default function Page() {
  const [query, setQuery] = useState('');
  const [constraints, setConstraints] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | error | result
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);

  async function handleSubmit() {
    const q = query.trim();
    const c = constraints.trim();
    if (!q) return;

    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/decide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, constraints: c }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      setResult(data);
      setStatus('result');
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong.');
      setStatus('error');
    }
  }

  function handleReset() {
    setQuery('');
    setConstraints('');
    setResult(null);
    setStatus('idle');
  }

  return (
    <div className="wrap">
      <header>
        <p className="eyebrow">DECISION AGENT</p>
        <h1>State your case.</h1>
        <p>
          Describe what you're deciding. It researches the real options, keeps only what
          actually matters, and gives you one ruling — plus whatever it couldn't confirm.
        </p>
      </header>

      {status !== 'loading' && status !== 'result' && (
        <div className="paper">
          <div className="field">
            <label htmlFor="query">What are you deciding?</label>
            <textarea
              id="query"
              placeholder="e.g. Best project management tool for a 5-person startup"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="constraints">Constraints or priorities (optional)</label>
            <input
              type="text"
              id="constraints"
              placeholder="e.g. under $50/month, must integrate with Slack"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
            />
          </div>
          <button type="button" className="btn-primary" onClick={handleSubmit}>
            Reach a verdict
          </button>
        </div>
      )}

      {status === 'loading' && (
        <div className="loading-block">
          <div className="pulse-dots">
            <span></span><span></span><span></span>
          </div>
          <p>Weighing the evidence…</p>
        </div>
      )}

      {status === 'error' && (
        <div className="paper error-card">
          <h3>The case fell through</h3>
          <p>{errorMsg}</p>
          <button type="button" className="btn-secondary" onClick={handleSubmit}>
            Try again
          </button>
        </div>
      )}

      {status === 'result' && result && (
        <>
          {result.raw ? (
            <div className="paper">
              <p className="eyebrow on-paper">Recommendation</p>
              <div className="rec-name">Could not structure a clean ruling</div>
              <div className="raw-fallback">{escapeHtml(result.raw)}</div>
            </div>
          ) : (
            <>
              <div className="paper verdict-card">
                <div className="stamp">Ruling</div>
                <p className="eyebrow on-paper">Recommendation</p>
                <div className="rec-name">{result.recommendation || '—'}</div>
                <p className="rec-why">{result.why || ''}</p>
                <span className={`confidence-pill conf-${['high', 'medium', 'low'].includes((result.confidence || '').toLowerCase()) ? result.confidence.toLowerCase() : 'medium'}`}>
                  <span className="dot"></span>
                  <span>{(result.confidence || 'medium').replace(/^\w/, (c) => c.toUpperCase())} confidence</span>
                </span>
              </div>

              <div className="paper">
                <p className="section-title">The evidence</p>
                <div className="evidence-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Option</th>
                        {(result.criteria || []).map((c, i) => (
                          <th key={i}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(result.options || []).map((opt, i) => {
                        const isBest =
                          (opt.name || '').trim().toLowerCase() ===
                          (result.recommendation || '').trim().toLowerCase();
                        return (
                          <tr key={i} className={isBest ? 'best-row' : ''}>
                            <td className="opt-name">
                              {opt.name}
                              {opt.price ? (
                                <>
                                  <br />
                                  <span className="opt-price">{opt.price}</span>
                                </>
                              ) : null}
                            </td>
                            {(result.criteria || []).map((_, ci) => (
                              <td key={ci}>{(opt.values && opt.values[ci]) || '—'}</td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="paper">
                <p className="section-title" style={{ borderTop: 'none', paddingTop: 0 }}>
                  Still unresolved
                </p>
                <div className="unresolved-box">
                  {(result.uncertain || []).length === 0 ? (
                    <p className="none">
                      Nothing flagged — but double-check anything time-sensitive, like pricing,
                      yourself.
                    </p>
                  ) : (
                    <ul>
                      {result.uncertain.map((u, i) => (
                        <li key={i}>{u}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="paper">
                <p className="section-title" style={{ borderTop: 'none', paddingTop: 0 }}>
                  Sources
                </p>
                <ul className="sources-list">
                  {(result.sources || []).length === 0 ? (
                    <li style={{ color: 'var(--ink-soft)', fontSize: 13 }}>No sources returned.</li>
                  ) : (
                    result.sources.map((s, i) => (
                      <li key={i}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.title || s.url}
                        </a>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </>
          )}

          <div className="spacer-16"></div>
          <button type="button" className="btn-secondary" onClick={handleReset}>
            Open a new case
          </button>
        </>
      )}
    </div>
  );
}
