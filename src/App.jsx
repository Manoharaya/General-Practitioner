import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Users, 
  Sparkles, 
  FileText, 
  MessageSquare, 
  DollarSign, 
  Sun, 
  Moon, 
  Heart, 
  Activity, 
  Clock, 
  Menu,
  X
} from 'lucide-react';

// View Imports
import Dashboard from './views/Dashboard';
import SessionMonitor from './views/SessionMonitor';
import AIAssistant from './views/AIAssistant';
import Documentation from './views/Documentation';
import CommunicationHub from './views/CommunicationHub';
import BillingAnalytics from './views/BillingAnalytics';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [alertCounts, setAlertCounts] = useState({
    pathology: 3,
    overbooked: 1,
    recall: 1
  });

  // Effect to manage adding/removing the .dark class on the html element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, badgeKey: null },
    { id: 'session', label: 'Session Monitor', icon: Users, badgeKey: 'overbooked' },
    { id: 'assistant', label: 'Ask AI Assistant', icon: Sparkles, badgeKey: null },
    { id: 'documentation', label: 'SOAP Notes Drafter', icon: FileText, badgeKey: null },
    { id: 'communication', label: 'Recall SMS Hub', icon: MessageSquare, badgeKey: 'recall' },
    { id: 'billing', label: 'Billing Optimiser', icon: DollarSign, badgeKey: null }
  ];

  const getSidebarBadgeCount = (item) => {
    if (!item.badgeKey) return 0;
    return alertCounts[item.badgeKey] || 0;
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <aside style={{
        width: '260px',
        backgroundColor: 'var(--bg-sidebar)',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        zIndex: 50,
        position: 'relative',
        transition: 'all 0.3s'
      }} className={`sidebar-nav ${mobileMenuOpen ? 'mobile-open' : 'mobile-closed'}`}>
        
        {/* Sidebar Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)',
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 12px rgba(2, 132, 199, 0.3)'
          }}>
            <Heart size={20} fill="white" />
          </div>
          <div>
            <h1 style={{ color: 'white', fontSize: '18px', fontWeight: '700', letterSpacing: '-0.02em', lineHeight: '1.2' }}>
              AI GP Intel
            </h1>
            <span style={{ color: '#0ea5e9', fontSize: '11px', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Practice suite
            </span>
          </div>
        </div>

        {/* Sidebar Menu Items */}
        <nav style={{ flex: 1, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const badgeCount = getSidebarBadgeCount(item);
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  background: isActive ? 'var(--sidebar-active)' : 'transparent',
                  color: isActive ? 'var(--text-sidebar-active)' : 'var(--text-sidebar)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  fontSize: '14px',
                  fontWeight: isActive ? '600' : '500',
                  transition: 'all 0.2s',
                  position: 'relative'
                }}
                className="sidebar-item-hover"
              >
                <Icon size={18} style={{ color: isActive ? '#38bdf8' : 'inherit' }} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {badgeCount > 0 && (
                  <span className="badge badge-danger" style={{ 
                    padding: '2px 8px', 
                    fontSize: '10px', 
                    fontWeight: '700',
                    background: 'var(--danger)',
                    color: 'white',
                    borderRadius: '99px'
                  }}>
                    {badgeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: 'var(--text-sidebar)'
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--success)', boxShadow: '0 0 10px var(--success)' }}></div>
          <span style={{ fontSize: '13px' }}>System: Active Secure</span>
        </div>
      </aside>

      {/* Main View Shell */}
      <main className="main-content">
        {/* Topbar Layout */}
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--border-color)',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          {/* Mobile navigation menu trigger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              onClick={() => setMobileMenuOpen(prev => !prev)}
              style={{
                background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer',
                display: 'none' // Controlled via media queries in index.css
              }}
              className="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: '700' }}>
                {activeTab === 'dashboard' && 'Operations Dashboard'}
                {activeTab === 'session' && 'Live Session Monitor'}
                {activeTab === 'assistant' && 'AI GP Assistant'}
                {activeTab === 'documentation' && 'Clinical Documentation Builder'}
                {activeTab === 'communication' && 'Recall & Communication Hub'}
                {activeTab === 'billing' && 'Billing Projections & Audit'}
              </h2>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                June 1, 2026 • 19:55
              </span>
            </div>
          </div>

          {/* Quick Action Indicators & Theme toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Pathology Alert Widget */}
            {alertCounts.pathology > 0 && (
              <div 
                onClick={() => { setActiveTab('dashboard'); }}
                style={{ 
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', 
                  padding: '8px 12px', borderRadius: 'var(--radius-sm)', 
                  backgroundColor: 'var(--danger-light)', color: 'var(--danger-text)',
                  fontSize: '12px', fontWeight: '600'
                }}
              >
                <Activity size={14} /> {alertCounts.pathology} pathology logs pending review
              </div>
            )}

            {/* Dark Mode toggle button */}
            <button
              onClick={toggleTheme}
              style={{
                width: '40px', height: '40px', borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--card-bg)', border: '1px solid var(--card-border)',
                color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s'
              }}
              className="theme-toggle-btn"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        {/* Tab view components switch */}
        <div style={{ flex: 1 }}>
          {activeTab === 'dashboard' && (
            <Dashboard 
              setActiveTab={setActiveTab} 
              alertCounts={alertCounts} 
              setAlertCounts={setAlertCounts} 
            />
          )}
          {activeTab === 'session' && (
            <SessionMonitor 
              alertCounts={alertCounts} 
              setAlertCounts={setAlertCounts} 
            />
          )}
          {activeTab === 'assistant' && (
            <AIAssistant 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
            />
          )}
          {activeTab === 'documentation' && (
            <Documentation />
          )}
          {activeTab === 'communication' && (
            <CommunicationHub />
          )}
          {activeTab === 'billing' && (
            <BillingAnalytics />
          )}
        </div>
      </main>

      {/* Embedded Style rules specific to layout responsive scaling */}
      <style>{`
        @media (max-width: 640px) {
          .mobile-menu-btn { display: block !important; }
          .sidebar-nav {
            position: fixed !important;
            left: 0;
            top: 0;
            bottom: 0;
            transform: translateX(-100%);
          }
          .sidebar-nav.mobile-open {
            transform: translateX(0);
          }
          .main-content {
            padding-top: 80px !important;
          }
        }
      `}</style>
    </div>
  );
}
