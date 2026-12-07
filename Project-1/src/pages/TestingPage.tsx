import { useState, useMemo } from 'react';
import { Search, CheckCircle, XCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import type { TestCase } from '../data/networkData';

interface TestingPageProps {
  cases: TestCase[];
  stats: { total: number; pass: number; fail: number; notTested: number };
  updateStatus: (id: string, status: TestCase['status'], actual?: string) => void;
}

// ──────────────────────────────────────────────────────────
// Status badge
// ──────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: TestCase['status'] }) {
  if (status === 'pass')       return <span className="status-pass"><CheckCircle size={11} /> Pass</span>;
  if (status === 'fail')       return <span className="status-fail"><XCircle size={11} /> Fail</span>;
  return <span className="status-not-tested"><Clock size={11} /> Not Tested</span>;
}

// ──────────────────────────────────────────────────────────
// Single test case card
// ──────────────────────────────────────────────────────────
function TestCard({ tc, onUpdate }: { tc: TestCase; onUpdate: TestingPageProps['updateStatus'] }) {
  const [open, setOpen] = useState(false);
  const [actual, setActual] = useState(tc.actual);

  const handleStatusChange = (newStatus: TestCase['status']) => {
    onUpdate(tc.id, newStatus, actual);
  };

  return (
    <div className={`glass-card overflow-hidden rounded-xl border transition-colors
      ${tc.status === 'pass'  ? 'border-emerald-500/20'
        : tc.status === 'fail' ? 'border-red-500/20'
        : 'border-white/10'}`}
    >
      <button
        id={`test-toggle-${tc.id}`}
        onClick={() => setOpen(p => !p)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
      >
        <span className="font-mono text-xs text-slate-500 w-16 flex-shrink-0">{tc.id}</span>
        <p className="text-sm font-medium text-white flex-1 text-left">{tc.objective}</p>
        <StatusBadge status={tc.status} />
        {open ? <ChevronUp size={14} className="text-slate-500 ml-2" /> : <ChevronDown size={14} className="text-slate-500 ml-2" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 animate-fade-in border-t border-white/5 pt-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {[
              { label: 'Initial Conditions', value: tc.conditions },
              { label: 'Commands / Actions', value: tc.commands },
              { label: 'Expected Result',    value: tc.expected },
            ].map(f => (
              <div key={f.label} className={f.label === 'Commands / Actions' ? 'md:col-span-2' : ''}>
                <p className="text-slate-500 mb-1">{f.label}</p>
                <p className={`text-slate-300 leading-relaxed ${f.label === 'Commands / Actions' ? 'font-mono bg-[#010b1a] px-3 py-2 rounded border border-white/5' : ''}`}>
                  {f.value}
                </p>
              </div>
            ))}

            {/* Actual result — editable */}
            <div className="md:col-span-2">
              <p className="text-slate-500 mb-1">Actual Result <span className="text-cyan-600">(editable)</span></p>
              <textarea
                id={`actual-${tc.id}`}
                value={actual}
                onChange={e => setActual(e.target.value)}
                onBlur={() => onUpdate(tc.id, tc.status, actual)}
                placeholder="Enter actual result after testing in Packet Tracer..."
                rows={2}
                className="w-full bg-[#010b1a] border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-300 placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/50 resize-none font-mono"
              />
            </div>

            {/* Troubleshooting */}
            <div className="md:col-span-2">
              <p className="text-slate-500 mb-1">Troubleshooting (if failed)</p>
              <p className="text-slate-400 text-xs leading-relaxed">{tc.troubleshooting}</p>
            </div>
          </div>

          {/* Status buttons */}
          <div className="flex items-center gap-2 pt-2 border-t border-white/5">
            <span className="text-xs text-slate-500 mr-2">Mark as:</span>
            {(['pass', 'fail', 'not-tested'] as const).map(s => (
              <button
                key={s}
                id={`status-${tc.id}-${s}`}
                onClick={() => handleStatusChange(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${tc.status === s
                    ? s === 'pass'       ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                      : s === 'fail'     ? 'bg-red-500/30 text-red-300 border border-red-500/50'
                      : 'bg-slate-500/30 text-slate-300 border border-slate-500/50'
                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                  }`}
              >
                {s === 'pass' ? '✓ Pass' : s === 'fail' ? '✗ Fail' : '⟳ Not Tested'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// TestingPage
// ──────────────────────────────────────────────────────────
export default function TestingPage({ cases, stats, updateStatus }: TestingPageProps) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | TestCase['status']>('all');

  const filtered = useMemo(() =>
    cases.filter(tc => {
      const matchSearch = tc.objective.toLowerCase().includes(search.toLowerCase()) ||
        tc.id.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === 'all' || tc.status === filterStatus;
      return matchSearch && matchStatus;
    }),
    [cases, search, filterStatus]
  );

  const passRate = stats.total > 0 ? Math.round((stats.pass / stats.total) * 100) : 0;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-slide-up">
      <div>
        <h1 className="section-title">Test Case Tracker</h1>
        <p className="section-subtitle">22 practical test cases — mark results after building the lab in Packet Tracer</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total',      value: stats.total,      color: 'text-white',        bg: 'bg-white/5' },
          { label: 'Passed',     value: stats.pass,       color: 'text-emerald-400',  bg: 'bg-emerald-500/10' },
          { label: 'Failed',     value: stats.fail,       color: 'text-red-400',      bg: 'bg-red-500/10' },
          { label: 'Not Tested', value: stats.notTested,  color: 'text-slate-400',    bg: 'bg-slate-500/10' },
        ].map(s => (
          <div key={s.label} className={`glass-card p-4 ${s.bg}`}>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-sm text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="glass-card p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-slate-400">Pass Rate</span>
          <span className="font-bold text-white">{passRate}%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2.5">
          <div
            className="h-2.5 bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500"
            style={{ width: `${passRate}%` }}
          />
        </div>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="test-search"
            type="text"
            placeholder="Search test ID or objective..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50"
          />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-white/10">
          {(['all', 'pass', 'fail', 'not-tested'] as const).map(f => (
            <button
              key={f}
              id={`filter-${f}`}
              onClick={() => setFilterStatus(f)}
              className={`px-3 py-2.5 text-xs font-medium transition-colors capitalize
                ${filterStatus === f ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              {f === 'all' ? 'All' : f === 'not-tested' ? 'Not Tested' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Test cards */}
      <div className="space-y-2">
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">No test cases match your filter.</div>
        )}
        {filtered.map(tc => (
          <TestCard key={tc.id} tc={tc} onUpdate={updateStatus} />
        ))}
      </div>

      {/* Disclaimer */}
      <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-300">
        <strong>Instructions:</strong> Build the lab in Cisco Packet Tracer using the configuration files provided.
        Then run each test case, record the actual result in the editable field, and mark Pass or Fail.
        Test results are stored in browser session memory only and reset on page reload.
      </div>
    </div>
  );
}
