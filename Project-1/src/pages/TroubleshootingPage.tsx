import { useState, useMemo } from 'react';
import { Search, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { troubleshootingScenarios } from '../data/networkData';

// Category color mapping
const categoryColors: Record<string, string> = {
  'IP Addressing':     'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  'DHCP':              'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'OSPF / Routing':    'bg-green-500/20 text-green-400 border-green-500/30',
  'VLANs':             'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'Switching':         'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  'Security / ACL':    'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'NAT':               'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'Security':          'bg-red-500/20 text-red-400 border-red-500/30',
};

function ScenarioCard({ scenario }: { scenario: typeof troubleshootingScenarios[0] }) {
  const [open, setOpen] = useState(false);
  const colorClass = categoryColors[scenario.category] ?? 'bg-slate-500/20 text-slate-400 border-slate-500/30';

  return (
    <div className="glass-card overflow-hidden rounded-xl">
      <button
        id={`ts-toggle-${scenario.id}`}
        onClick={() => setOpen(p => !p)}
        className="w-full flex items-center gap-3 px-5 py-4 hover:bg-white/5 transition-colors text-left"
      >
        <div className="w-9 h-9 bg-orange-500/20 border border-orange-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
          <AlertTriangle size={16} className="text-orange-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <span className="font-mono text-xs text-slate-500">{scenario.id}</span>
            <p className="font-bold text-white text-sm">{scenario.title}</p>
          </div>
          <span className={`inline-flex text-xs px-2 py-0.5 rounded-full border ${colorClass}`}>
            {scenario.category}
          </span>
        </div>
        {open ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-4 animate-fade-in border-t border-white/5 pt-4">
          {/* Symptoms */}
          <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-xs font-semibold text-red-400 mb-1">🚨 Symptoms</p>
            <p className="text-sm text-slate-300 leading-relaxed">{scenario.symptom}</p>
          </div>

          {/* Diagnostic commands */}
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Diagnostic Commands</p>
            <pre className="code-block text-xs leading-relaxed whitespace-pre-wrap">
              <code>{scenario.diagnosticCommands}</code>
            </pre>
          </div>

          {/* Root cause */}
          <div className="rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
            <p className="text-xs font-semibold text-orange-400 mb-1">🔍 Root Cause</p>
            <p className="text-sm text-slate-300 leading-relaxed">{scenario.rootCause}</p>
          </div>

          {/* Fix */}
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">Fix (Exact Commands)</p>
            <pre className="code-block text-xs leading-relaxed whitespace-pre-wrap">
              <code>{scenario.fix}</code>
            </pre>
          </div>

          {/* Verification */}
          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
            <p className="text-xs font-semibold text-emerald-400 mb-1">✅ Verification</p>
            <p className="text-sm text-slate-300 leading-relaxed font-mono">{scenario.verification}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// TroubleshootingPage
// ──────────────────────────────────────────────────────────
export default function TroubleshootingPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = [...new Set(troubleshootingScenarios.map(s => s.category))];
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() =>
    troubleshootingScenarios.filter(s => {
      const matchSearch  = s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.symptom.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
      return matchSearch && matchCat;
    }),
    [search, selectedCategory]
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-slide-up">
      <div>
        <h1 className="section-title">Troubleshooting Lab</h1>
        <p className="section-subtitle">15 realistic fault scenarios with symptoms, root causes, fixes, and verification steps</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Scenarios',  value: '15', color: 'text-orange-400' },
          { label: 'IP / Routing',     value: '5',  color: 'text-cyan-400' },
          { label: 'Switching / VLAN', value: '4',  color: 'text-blue-400' },
          { label: 'Security / ACL',   value: '3',  color: 'text-red-400' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search + category filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="ts-search"
            type="text"
            placeholder="Search by title or symptom..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              id={`cat-${cat.replace(/[^a-zA-Z0-9]/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap
                ${selectedCategory === cat
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'bg-white/5 text-slate-400 border border-white/10 hover:text-slate-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario cards */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">No scenarios match your filter.</div>
        )}
        {filtered.map(s => (
          <ScenarioCard key={s.id} scenario={s} />
        ))}
      </div>

      {/* Methodology */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-white mb-3">Troubleshooting Methodology (OSI Model Approach)</h3>
        <div className="space-y-2 text-sm">
          {[
            { layer: 'L1 Physical',   steps: 'Check cable type, interface status (show ip interface brief), link LEDs' },
            { layer: 'L2 Data Link',  steps: 'Check VLAN (show vlan brief), trunk (show interfaces trunk), port state, EtherChannel' },
            { layer: 'L3 Network',    steps: 'Check IP addresses (show ip interface), routing table (show ip route), OSPF neighbors' },
            { layer: 'Security',      steps: 'Check ACL hit counters (show ip access-lists), NAT translations, SSH restrictions' },
            { layer: 'Services',      steps: 'Check DHCP bindings, DNS server config, HTTP service enabled' },
          ].map(m => (
            <div key={m.layer} className="flex gap-3">
              <span className="text-cyan-400 font-mono text-xs w-24 flex-shrink-0 pt-0.5">{m.layer}</span>
              <p className="text-slate-400 text-xs leading-relaxed">{m.steps}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
