import { useEffect, useState } from 'react';
import BusinessPlanBanner from '../../components/BusinessPlanBanner.jsx';
import AllowBlockList from './AllowBlockList.jsx';
import RecentChecks from './RecentChecks.jsx';
import StatusBadge from './StatusBadge.jsx';

const referenceChecks = [
  { id: 'reference-1', email: 'guddanti@7thgear.ai', status: 'Valid', score: 95, provider: 'Gmail', mxHost: 'aspmx.l.google.com', flags: 'None', date: '25/12/2026, 11:25:57' },
  { id: 'reference-2', email: 'gudanti@7thgear.ai', status: 'Invalid', score: 0, provider: 'Gmail', date: '25/12/2026, 11:21:54' },
];

const samples = [
  { id: 'sample-1', email: 'alex@example.com', status: 'Valid', score: 95, provider: 'Sample provider', date: 'Sample' },
  { id: 'sample-2', email: 'typo@example.com', status: 'Invalid', score: 0, provider: 'Sample provider', date: 'Sample' },
];

export default function EmailVerificationPage({ showTrial, onDismissTrial }) {
  const [email, setEmail] = useState(referenceChecks[0].email);
  const [result, setResult] = useState(referenceChecks[0]);
  const [history, setHistory] = useState(referenceChecks);
  const [rules, setRules] = useState([]);
  const [emailError, setEmailError] = useState(false);
  const [pendingCheck, setPendingCheck] = useState(null);
  const checking = Boolean(pendingCheck);

  useEffect(() => {
    if (!pendingCheck) return;
    // Simulate the request interval while the prototype uses local checks.
    const timer = window.setTimeout(() => {
      setResult(pendingCheck);
      setHistory(previous => [pendingCheck, ...previous]);
      setPendingCheck(null);
    }, 750);
    return () => window.clearTimeout(timer);
  }, [pendingCheck]);

  function checkEmail(event) {
    event.preventDefault();
    if (checking || !email.trim()) return;
    const address = email.trim().toLowerCase();
    const domain = address.split('@').at(-1);
    const matchedRule = rules.find(rule => rule.target === address)
      ?? rules.find(rule => rule.target === domain);
    const status = matchedRule ? matchedRule.list + ' rule matched' : 'Format passed';
    const check = {
      id: crypto.randomUUID(), email: address, status, provider: '—', date: new Date().toLocaleString('en-GB'),
    };
    setResult(null);
    setPendingCheck(check);
  }

  function addRule(rule) {
    setRules(previous => [rule, ...previous.filter(saved => saved.target !== rule.target)]);
  }

  return (
    <main id="verification">
      {showTrial && <BusinessPlanBanner onDismiss={onDismissTrial} />}
      <section className="verification" aria-labelledby="check-title">
        <div className="verification-intro">
          <div>
            <h2 id="check-title">Verify an email address</h2>
            <p className="muted">Check whether an email address really exists before you send to it, so your emails land instead of bouncing.</p>
          </div>
          <aside className="cost"><span>Cost</span><strong>1 credit</strong><span>Per check</span></aside>
        </div>
        <ul className="capabilities">
          {['Mailbox status', 'Trust score', 'Provider', 'Reasons to act on'].map(item => <li key={item}><span aria-hidden="true">✓</span> {item}</li>)}
        </ul>
        <form className="verification-form" onSubmit={checkEmail}>
          <label className="eyebrow" htmlFor="email">Email address</label>
          <div className="check-form">
            <input
              id="email"
              type="email"
              required
              placeholder="name@company.com"
              value={email}
              aria-invalid={emailError}
              aria-describedby={emailError ? 'email-error' : undefined}
              onInvalid={event => {
                event.preventDefault();
                setEmailError(true);
                event.target.focus();
              }}
              onChange={event => {
                setEmail(event.target.value);
                setResult(null);
                setEmailError(false);
                setPendingCheck(null);
              }}
            />
            <button type="submit" className="form-action verify-action" disabled={!email.trim()} aria-disabled={checking} aria-busy={checking}>
              {checking ? 'Checking…' : 'Check email · 1 credit'}
            </button>
          </div>
          {emailError && <p className="form-error" id="email-error" role="alert">Enter a complete email address, like name@company.com.</p>}
        </form>
        <div role="status">
          {result && (
            <dl className="result">
              <dt>Status</dt><dd><StatusBadge status={result.status} /></dd>
              <dt>Trust score</dt><dd className="score">{result.score == null ? 'Unavailable' : <><progress max="100" value={result.score} aria-label="Trust score" /><code>{result.score}/100</code></>}</dd>
              <dt>Provider</dt><dd>{result.provider}</dd>
              <dt>MX host</dt><dd><code>{result.mxHost ?? 'Unavailable'}</code></dd>
              <dt>Flags</dt><dd className="muted">{result.flags ?? 'Unavailable'}</dd>
            </dl>
          )}
        </div>
      </section>
      <RecentChecks history={history} samples={samples} />
      <AllowBlockList rules={rules} onAddRule={addRule} />
    </main>
  );
}
