import { useState } from 'react';
import StatusBadge from './StatusBadge.jsx';

export default function RecentChecks({ history, samples }) {
  const [showSamples, setShowSamples] = useState(false);
  const [filter, setFilter] = useState('');
  const checks = (showSamples ? samples : history).filter(check =>
    check.email.toLowerCase().includes(filter.trim().toLowerCase()),
  );

  return (
    <section className="panel" id="history" aria-labelledby="history-title">
      <div className="section-heading">
        <h2 id="history-title">Recent Checks</h2>
        <div className="history-filter">
          <span className="muted" role="status">{checks.length} total</span>
          <input type="search" aria-label="Filter checks by email" placeholder="Filter by email..."
            value={filter} onChange={event => setFilter(event.target.value)} />
        </div>
      </div>
      <div className="history-options" role="group" aria-label="History source">
        <button type="button" className="secondary" aria-pressed={!showSamples} onClick={() => setShowSamples(false)}>History</button>
        <button type="button" className="secondary" aria-pressed={showSamples} onClick={() => setShowSamples(true)}>Sample history</button>
      </div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Email</th><th>Status</th><th>Trust score</th><th>Provider</th><th>Checked</th></tr></thead>
          <tbody>
            {checks.map(check => (
              <tr key={check.id}>
                <td><code>{check.email}</code></td><td><StatusBadge status={check.status} /></td>
                <td><code>{check.score == null ? '—' : check.score + '/100'}</code></td>
                <td>{check.provider}</td><td className="muted">{check.date}</td>
              </tr>
            ))}
            {!checks.length && <tr><td colSpan={5} className="muted">{filter.trim() ? 'No checks match this email.' : 'No checks yet.'}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
