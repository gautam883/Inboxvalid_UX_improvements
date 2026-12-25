import { useLayoutEffect, useRef, useState } from 'react';
import mark from '../assets/inboxvalid-mark.png';
import Icon from './Icon.jsx';

const groups = [
  { title: 'Features', items: [['Email Verification', 'mail', '#verification'], ['Email Finder', 'search'], ['Deliverability', 'globe']] },
  { title: 'Bulk', items: [['Bulk Email Verify', 'bulkMail'], ['Bulk Email Finder', 'bulkFinder'], ['Bulk Deliverability', 'bulkDeliverability']] },
  {
    title: 'Account',
    items: [
      ['Profile', 'user'],
      ['Notifications', 'bell'],
      ['History', 'clock', '#history'],
      ['Reports', 'report'],
      ['Integrations', 'layers'],
      ['Team Members', 'team'],
      ['API', 'key'],
      ['Billing', 'card'],
      ['Support', 'help'],
    ],
  },
];

function NavItem({ item: [label, icon, href], onClose }) {
  const content = <><Icon name={icon} /><span>{label}</span></>;
  return href ? (
    <a className="nav-item" href={href} aria-label={label} title={label} aria-current={href === '#verification' ? 'page' : undefined} onClick={onClose}>{content}</a>
  ) : <span className="nav-item" title={label} aria-disabled="true">{content}</span>;
}

export default function Sidebar({ open, collapsed, onClose, onCollapse }) {
  const navigation = useRef(null);

  useLayoutEffect(() => {
    const nav = navigation.current;
    let previewDepth = 0;

    function updateFade() {
      const remaining = nav.scrollHeight - nav.clientHeight - nav.scrollTop;
      const depth = Math.max(0, previewDepth - nav.scrollTop);
      nav.style.setProperty('--fade-end', remaining > 1 ? depth + 'px' : '0px');
      nav.style.setProperty('--fade-height', Math.min(32, Math.max(0, remaining)) + 'px');
    }

    function measure() {
      // At the top, end the fade halfway through the last visible item.
      const bottom = nav.getBoundingClientRect().bottom;
      const rows = Array.from(nav.querySelectorAll('.nav-item'));
      const row = rows.reverse().find(item => {
        const rect = item.getBoundingClientRect();
        return rect.top + nav.scrollTop + rect.height / 2 <= bottom;
      });
      previewDepth = 0;
      if (row) {
        const rect = row.getBoundingClientRect();
        previewDepth = Math.min(40, Math.max(0, bottom - rect.top - nav.scrollTop - rect.height / 2 - 14));
      }
      updateFade();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    for (const child of nav.children) observer.observe(child);
    nav.addEventListener('scroll', updateFade, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      nav.removeEventListener('scroll', updateFade);
    };
  }, []);

  const [preview, setPreview] = useState(false);
  const previewOpen = collapsed && preview;
  const [tooltipDismissed, setTooltipDismissed] = useState(false);
  const toggleLabel = collapsed ? 'Expand' : 'Collapse';

  function handlePointerEnter() {
    if (collapsed) setPreview(true);
  }

  function toggleSidebar() {
    setTooltipDismissed(true);
    setPreview(false);
    onCollapse();
  }

  return (
    <aside
      className={open ? 'sidebar sidebar-open' : 'sidebar'}
      id="sidebar"
      data-preview={previewOpen}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={event => {
        if (event.pointerType !== 'touch') setPreview(false);
      }}
      onFocus={event => {
        if (collapsed && event.target.matches(':focus-visible')) setPreview(true);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
          setPreview(false);
        }
      }}
    >
      <div className="sidebar-header">
        <a className="brand" href="#verification" aria-label="InboxValid" onClick={onClose}>
          <img src={mark} alt="" /><span>Inbox<span>Valid</span></span>
        </a>
        <button
          className="sidebar-toggle"
          type="button"
          aria-label={toggleLabel}
          aria-expanded={!collapsed}
          aria-controls="sidebar-navigation"
          data-dismissed={tooltipDismissed}
          onPointerEnter={() => setTooltipDismissed(false)}
          onFocus={() => setTooltipDismissed(false)}
          onKeyDown={event => {
            if (event.key === 'Escape') setTooltipDismissed(true);
          }}
          onClick={toggleSidebar}
        >
          <span className="sidebar-tooltip" aria-hidden="true">{toggleLabel}</span>
          <Icon name={collapsed ? 'panelExpand' : 'panelCollapse'} />
        </button>
      </div>
      <nav ref={navigation} id="sidebar-navigation" className="sidebar-nav" aria-label="Workspace" tabIndex={0}>
        <NavItem item={['Overview', 'home']} />
        {groups.map(({ title, items }) => (
          <div className="nav-group" key={title}>
            <h2>{title}</h2>
            {items.map(item => <NavItem key={item[0]} item={item} onClose={onClose} />)}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <NavItem item={['Quick Guide', 'help']} />
        <NavItem item={['Sign Out', 'logout']} />
      </div>
    </aside>
  );
}
