import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AllowBlockList({ rules, onAddRule }) {
  const [target, setTarget] = useState('');

  const [feedback, setFeedback] = useState('');
  const normalizedTarget = target.trim().toLowerCase();
  const editing = rules.some(rule => rule.target === normalizedTarget);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const list = form.get('list');
    onAddRule({ target: normalizedTarget, list, date: new Date().toLocaleDateString() });
    setFeedback(list + ' rule ' + (editing ? 'updated' : 'added') + ' for ' + normalizedTarget + '.');
    setTarget('');
  }

  return (
    <section className="panel" aria-labelledby="rules-title">
      <h2 id="rules-title">Allow and block list</h2>
      <p className="muted">Matching addresses skip the check and come back valid (allow) or invalid (block). An exact address beats its domain. Each lookup is still charged as one verification.</p>
      <form className="rule-form" onSubmit={handleSubmit}>
        <input required aria-label="Email address or domain" placeholder="jane@acme.com or acme.com"
          pattern="([^\s@]+@)?[^\s@.]+(\.[^\s@.]+)+" value={target}
          onChange={event => {
            setTarget(event.target.value);
            setFeedback('');
          }} />
        <div className="rule-select">
          <select name="list" aria-label="Rule type">
            <option>Block</option>
            <option>Allow</option>
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
        <button type="submit" className="form-action" disabled={!normalizedTarget}>
          {editing ? 'Update' : 'Add'}
        </button>
      </form>
      <div className="rule-feedback" role="status">{feedback}</div>
      <div className="table-scroll">
        <table>
          <thead><tr><th>Address or domain</th><th>List</th><th>Added</th></tr></thead>
          <tbody>
            {rules.map(rule => (
              <tr key={rule.target}><td>{rule.target}</td><td>{rule.list}</td><td>{rule.date}</td></tr>
            ))}
            {!rules.length && <tr><td colSpan={3} className="muted">No rules yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
