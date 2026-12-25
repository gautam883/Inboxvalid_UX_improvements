import Icon from './Icon.jsx';

export default function BusinessPlanBanner({ onDismiss }) {
  return (
    <aside className="business-plan" aria-label="Business Pro Trial">
      <span className="business-badge">Business</span>
      <p><strong>Apply for the Business Pro Trial.</strong> Add 90,000 credits for 30 days with no daily limit.</p>
      <a href="https://inboxvalid.com">Apply Now →</a>
      <button className="dismiss" type="button" aria-label="Dismiss trial banner" onClick={onDismiss}><Icon name="close" /></button>
    </aside>
  );
}
