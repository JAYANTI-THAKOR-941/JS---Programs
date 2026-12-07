import {
  Network, Shield, Server, Bug, Terminal, Wifi,
  CheckCircle, XCircle, Clock, ArrowRight, GitBranch,
  Globe, Lock, Cpu,
} from 'lucide-react';

interface OverviewPageProps {
  onNavigate: (page: string) => void;
  stats: { total: number; pass: number; fail: number; notTested: number };
}

// ──────────────────────────────────────────────────────────
// Skill badges
// ──────────────────────────────────────────────────────────
const skills = [
  'VLANs & 802.1Q Trunking', 'Router-on-a-Stick', 'OSPF Area 0',
  'NAT / PAT Overload', 'Extended & Standard ACLs', 'SSH Version 2',
  'DHCP & ip helper-address', 'IPv6 Dual-Stack', 'EtherChannel LACP',
  'STP PVST+ & Root Bridge', 'Port Security', 'BPDUGuard & PortFast',
  'Subnetting & VLSM', 'DNS & HTTP Services', 'Network Troubleshooting',
];

// ──────────────────────────────────────────────────────────
// Quick nav cards
// ──────────────────────────────────────────────────────────
const quickLinks = [
  { id: 'topology',        label: 'Network Topology',   icon: Network,  desc: 'Visual enterprise topology diagram', color: 'from-cyan-500/20 to-blue-600/10 border-cyan-500/30' },
  { id: 'vlans',           label: 'VLANs & IP Plan',    icon: Wifi,     desc: '9 VLANs with full subnetting tables',  color: 'from-purple-500/20 to-indigo-600/10 border-purple-500/30' },
  { id: 'configs',         label: 'IOS Configurations', icon: Terminal,  desc: 'Complete Cisco CLI for all devices',   color: 'from-green-500/20 to-emerald-600/10 border-green-500/30' },
  { id: 'security',        label: 'Security Policies',  icon: Shield,   desc: 'ACLs, port security, SSH hardening',  color: 'from-orange-500/20 to-red-600/10 border-orange-500/30' },
  { id: 'testing',         label: 'Test Tracker',        icon: Bug,      desc: '22 test cases with pass/fail tracking', color: 'from-yellow-500/20 to-amber-600/10 border-yellow-500/30' },
  { id: 'troubleshooting', label: 'Troubleshooting',    icon: Server,   desc: '15 fault scenarios with fixes',        color: 'from-rose-500/20 to-pink-600/10 border-rose-500/30' },
];

// ──────────────────────────────────────────────────────────
// Technologies
// ──────────────────────────────────────────────────────────
const technologies = [
  { name: 'Cisco Packet Tracer', icon: Cpu },
  { name: 'Cisco IOS', icon: Terminal },
  { name: 'OSPF Area 0', icon: GitBranch },
  { name: 'IPv4 & IPv6', icon: Globe },
  { name: 'NAT/PAT', icon: Network },
  { name: 'SSH v2 / ACLs', icon: Lock },
];

export default function OverviewPage({ onNavigate, stats }: OverviewPageProps) {
  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto animate-slide-up">

      {/* ── HERO ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 to-[#040d1e] border border-cyan-500/20 p-8">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative z-10">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 glow-cyan">
              <Network size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Enterprise Network Infrastructure
                <span className="text-gradient-cyan"> &amp; Security Lab</span>
              </h1>
              <p className="text-slate-400 max-w-3xl leading-relaxed">
                A production-quality CCNA portfolio project demonstrating a complete enterprise network with
                headquarters and branch connectivity, 9 VLANs, OSPF dynamic routing, NAT/PAT, IPv6 dual-stack,
                SSH-secured management, EtherChannel, STP, and comprehensive ACL security policies —
                implemented in Cisco Packet Tracer.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="status-badge bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">CCNA Portfolio</span>
                <span className="status-badge bg-blue-500/20 text-blue-400 border border-blue-500/30">Cisco IOS</span>
                <span className="status-badge bg-purple-500/20 text-purple-400 border border-purple-500/30">Network Security</span>
                <span className="status-badge bg-green-500/20 text-green-400 border border-green-500/30">Enterprise Design</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── STATS ROW ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Network Devices', value: '8', sub: 'Routers & Switches', color: 'text-cyan-400' },
          { label: 'VLANs', value: '9', sub: 'HQ + Branch + Parking', color: 'text-purple-400' },
          { label: 'Test Cases', value: stats.total.toString(), sub: `${stats.pass} Pass · ${stats.fail} Fail · ${stats.notTested} Pending`, color: 'text-yellow-400' },
          { label: 'Fault Scenarios', value: '15', sub: 'Realistic troubleshooting', color: 'text-rose-400' },
        ].map(s => (
          <div key={s.label} className="glass-card p-5">
            <p className={`text-4xl font-bold ${s.color} mb-1`}>{s.value}</p>
            <p className="text-sm font-semibold text-white">{s.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* ── TEST PROGRESS ── */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Test Progress</h2>
          <button
            id="go-to-tests"
            onClick={() => onNavigate('testing')}
            className="flex items-center gap-1 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle size={16} className="text-emerald-400" />
            <span className="text-slate-300">{stats.pass} Passed</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <XCircle size={16} className="text-red-400" />
            <span className="text-slate-300">{stats.fail} Failed</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock size={16} className="text-slate-500" />
            <span className="text-slate-300">{stats.notTested} Not Tested</span>
          </div>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <div
            className="h-2 bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
            style={{ width: `${stats.total > 0 ? ((stats.pass / stats.total) * 100) : 0}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Complete the lab in Packet Tracer, then update test status in the Test Tracker →
        </p>
      </div>

      {/* ── QUICK NAV ── */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Dashboard Sections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map(link => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                id={`quick-nav-${link.id}`}
                onClick={() => onNavigate(link.id)}
                className={`
                  text-left p-5 rounded-xl border bg-gradient-to-br ${link.color}
                  hover:scale-[1.02] transition-all duration-200 group
                `}
              >
                <Icon size={22} className="text-white mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-semibold text-white mb-1">{link.label}</p>
                <p className="text-sm text-slate-400">{link.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-xs text-cyan-400">
                  <span>Explore</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── SKILLS ── */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white mb-4">CCNA Skills Demonstrated</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map(skill => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* ── TECHNOLOGIES ── */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Technologies &amp; Tools</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {technologies.map(t => {
            const Icon = t.icon;
            return (
              <div key={t.name} className="glass-card p-4 flex flex-col items-center gap-2 text-center hover:border-cyan-500/30 transition-colors">
                <Icon size={24} className="text-cyan-400" />
                <p className="text-xs font-medium text-slate-300">{t.name}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── DISCLAIMER ── */}
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
        <p className="text-sm text-amber-300 font-semibold mb-1">⚠ Simulation Disclaimer</p>
        <p className="text-sm text-amber-200/70">
          This is a Cisco Packet Tracer simulation. No live routers or real internet connectivity are involved.
          All test results are placeholder — complete them after building the lab in Packet Tracer.
          The <code className="text-amber-300">.pkt</code> file must be built manually in the Packet Tracer GUI using the provided configuration files.
        </p>
      </div>
    </div>
  );
}
