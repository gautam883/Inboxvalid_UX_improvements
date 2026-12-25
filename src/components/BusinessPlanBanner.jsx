import { ArrowRight, Zap } from 'lucide-react';
import Icon from './Icon.jsx';

function TrialArtwork() {
  return (
    <>
      <svg className="trial-waves" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 15 }, (_, index) => (
          <path key={index} d={`M0 ${67 + index * 2} C120 ${90 - index * 6}, 150 ${-38 + index * 8}, 270 ${28 + index * 3} S360 65, 420 ${-18 + index * 3}`} />
        ))}
      </svg>
      <svg className="trial-outline" aria-hidden="true">
        <rect pathLength="100" rx="14" />
        <rect pathLength="100" rx="14" />
        <rect pathLength="100" rx="14" />
      </svg>
    </>
  );
}

export default function BusinessPlanBanner({ onDismiss }) {
  return (
    <aside className="business-plan" aria-label="Business Pro Trial">
      <TrialArtwork />
      <span className="trial-symbol"><Zap size={21} fill="currentColor" aria-hidden="true" /></span>
      <div className="trial-copy">
        <strong>Business Pro Trial</strong>
        <p>Add <b>90,000 credits</b> for 30 days with no daily limit.</p>
      </div>
      <a href="https://inboxvalid.com" target="_blank" rel="noopener noreferrer">Apply Now <ArrowRight size={16} aria-hidden="true" /></a>
      <button className="dismiss" type="button" aria-label="Dismiss trial banner" onClick={onDismiss}>
        <Icon name="close" />
      </button>
    </aside>
  );
}
