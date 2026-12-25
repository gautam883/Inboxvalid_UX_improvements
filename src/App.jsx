import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import Icon from './components/Icon.jsx';
import EmailVerificationPage from './features/email-verification/EmailVerificationPage.jsx';

export default function App() {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [showTrial, setShowTrial] = useState(true);
  const [dark, setDark] = useState(false);

  return (
    <div className="app-shell" data-collapsed={collapsed} data-theme={dark ? 'dark' : 'light'}>
      <Sidebar open={navigationOpen} collapsed={collapsed}
        onClose={() => setNavigationOpen(false)}
        onCollapse={() => setCollapsed(value => !value)} />
      <div className="workspace">
        <TopBar navigationOpen={navigationOpen}
          onToggleNavigation={() => setNavigationOpen(open => !open)}
          dark={dark} onToggleTheme={() => setDark(value => !value)} />
        <EmailVerificationPage showTrial={showTrial} onDismissTrial={() => setShowTrial(false)} />
      </div>
      <button className="chat" type="button" aria-label="Support chat (preview)" disabled>
        <Icon name="chat" /><span className="counter">1</span>
      </button>
    </div>
  );
}
