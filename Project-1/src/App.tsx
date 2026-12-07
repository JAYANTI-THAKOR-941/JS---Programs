import { useState, useCallback } from 'react';
import {
  Network, Shield, Server, Bug, BookOpen,
  Terminal, LayoutDashboard, ChevronRight, Github,
  Wifi, GitBranch, Globe,
} from 'lucide-react';
import OverviewPage from './pages/OverviewPage';
import TopologyPage from './pages/TopologyPage';
import VlanPage from './pages/VlanPage';
import ConfigsPage from './pages/ConfigsPage';
import SecurityPage from './pages/SecurityPage';
import TestingPage from './pages/TestingPage';
import TroubleshootingPage from './pages/TroubleshootingPage';
import { useTestCases } from './hooks/useTestCases';

// ──────────────────────────────────────────────────────────
// Navigation items
// ──────────────────────────────────────────────────────────
const navItems = [
  { id: 'overview',        label: 'Overview',          icon: LayoutDashboard },
  { id: 'topology',        label: 'Network Topology',  icon: Network },
  { id: 'vlans',           label: 'VLANs & Addressing',icon: Wifi },
  { id: 'configs',         label: 'Device Configs',    icon: Terminal },
  { id: 'security',        label: 'Security Policies', icon: Shield },
  { id: 'testing',         label: 'Test Tracker',      icon: Bug },
  { id: 'troubleshooting', label: 'Troubleshooting',   icon: BookOpen },
] as const;

type PageId = typeof navItems[number]['id'];

// ──────────────────────────────────────────────────────────
// App Component
// ──────────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const testCasesState = useTestCases();

  const handleNav = useCallback((id: PageId) => {
    setActivePage(id);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case 'overview':        return <OverviewPage onNavigate={handleNav} stats={testCasesState.stats} />;
      case 'topology':        return <TopologyPage />;
      case 'vlans':           return <VlanPage />;
      case 'configs':         return <ConfigsPage />;
      case 'security':        return <SecurityPage />;
      case 'testing':         return <TestingPage {...testCasesState} />;
      case 'troubleshooting': return <TroubleshootingPage />;
      default:                return <OverviewPage onNavigate={handleNav} stats={testCasesState.stats} />;
    }
  };

  const activeItem = navItems.find(n => n.id === activePage);

  return (
    <div className="flex h-screen bg-[#020917] overflow-hidden">
      {/* ── SIDEBAR ── */}
      <aside
        className={`
          flex flex-col bg-[#040d1e] border-r border-white/10
          transition-all duration-300 ease-in-out flex-shrink-0
          ${sidebarOpen ? 'w-64' : 'w-16'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Server size={16} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white leading-tight">Enterprise Network</p>
              <p className="text-xs text-cyan-400 leading-tight">CCNA Lab</p>
            </div>
          )}
          <button
            id="sidebar-toggle"
            onClick={() => setSidebarOpen(p => !p)}
            className={`ml-auto text-slate-500 hover:text-slate-300 transition-colors flex-shrink-0 ${!sidebarOpen ? 'hidden' : ''}`}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`nav-${id}`}
              onClick={() => handleNav(id)}
              className={`w-full text-left transition-all duration-200 rounded-lg
                flex items-center gap-3 px-3 py-2.5
                ${activePage === id
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }
              `}
            >
              <Icon size={18} className="flex-shrink-0" />
              {sidebarOpen && (
                <span className="text-sm font-medium whitespace-nowrap overflow-hidden">{label}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="p-3 border-t border-white/10 space-y-2">
            <a
              id="github-link"
              href="https://github.com/your-username/enterprise-network-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm"
            >
              <Github size={16} />
              <span>GitHub Repository</span>
            </a>
            <div className="px-3 py-2 text-xs text-slate-600">
              <p>Cisco Packet Tracer</p>
              <p className="text-cyan-700">CCNA Portfolio Project</p>
            </div>
          </div>
        )}

        {/* Collapse toggle when closed */}
        {!sidebarOpen && (
          <button
            id="sidebar-expand"
            onClick={() => setSidebarOpen(true)}
            className="m-3 p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all"
          >
            <ChevronRight size={18} className="rotate-0" />
          </button>
        )}
      </aside>

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-14 bg-[#040d1e]/80 border-b border-white/10 flex items-center px-6 gap-4 flex-shrink-0 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Globe size={14} className="text-cyan-500" />
            <span>Enterprise Network Infrastructure &amp; Security Lab</span>
            <ChevronRight size={14} />
            <span className="text-white">{activeItem?.label}</span>
          </div>

          <div className="ml-auto flex items-center gap-4">
            {/* Live status indicators */}
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 network-pulse inline-block" />
                <span className="text-slate-400">Static Lab Data</span>
              </span>
              <span className="flex items-center gap-1.5">
                <GitBranch size={12} className="text-cyan-500" />
                <span className="text-slate-400">v1.0.0</span>
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-grid">
          <div className="animate-fade-in">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
