import avatar from '../assets/avatar.png';
import Icon from './Icon.jsx';

export default function TopBar({ navigationOpen, onToggleNavigation, dark, onToggleTheme }) {
  return (
    <header className="top-bar">
      <button className="menu-button pill" type="button" aria-controls="sidebar"
        aria-expanded={navigationOpen} onClick={onToggleNavigation}>Menu</button>
      <h1>Email Verification</h1>
      <div className="account">
        <span className="pill credits"><Icon name="bolt" /><strong>9,998</strong> credits</span>
        <button className="pill icon-button" type="button" aria-label="Notifications (preview)" disabled>
          <Icon name="bell" /><span className="counter">1</span>
        </button>
        <span className="pill profile"><strong>gautamgupta44556</strong><span>FREE ▾</span></span>
        <button className="pill icon-button theme-button" type="button" aria-label="Dark theme" aria-pressed={dark} onClick={onToggleTheme}>
          <Icon name="moon" />
        </button>
        <img className="avatar" src={avatar} alt="Account avatar" />
      </div>
    </header>
  );
}
