import { useState } from 'react';
import { Shield, ChevronDown, ChevronUp, Lock, AlertTriangle } from 'lucide-react';
import { aclPolicies } from '../data/networkData';

function ActionBadge({ action }: { action: string }) {
  const isPermit = action.includes('permit');
  const isDeny   = action.includes('deny');
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold font-mono
      ${isPermit ? 'bg-emerald-500/20 text-emerald-400'
        : isDeny ? 'bg-red-500/20 text-red-400'
        : 'bg-slate-500/20 text-slate-400'
      }`}>
      {action}
    </span>
  );
}

function AclCard({ acl }: { acl: typeof aclPolicies[0] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card overflow-hidden rounded-xl">
      <button
        id={`acl-toggle-${acl.name}`}
        onClick={() => setOpen(p => !p)}
        className="w-full flex items-center gap-3 px-5 py-4 hover:bg-white/5 transition-colors text-left"
      >
        <div className="w-9 h-9 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
          <Lock size={16} className="text-red-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-bold text-white font-mono">{acl.name}</p>
            <span className="text-xs px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-slate-400">
              {acl.type}
            </span>
            <span className="text-xs text-slate-500">{acl.appliedOn}</span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{acl.purpose}</p>
        </div>
        <span className="text-xs text-cyan-500 font-mono">{acl.direction}</span>
        {open ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
      </button>

      {open && (
        <div className="px-5 pb-5 animate-fade-in">
          <table className="w-full text-xs">
            <thead>
              <tr className="table-header">
                <th className="text-left py-2 px-3 rounded-l">#</th>
                <th className="text-left py-2 px-3">Action</th>
                <th className="text-left py-2 px-3">Source</th>
                <th className="text-left py-2 px-3">Destination</th>
                <th className="text-left py-2 px-3 rounded-r">Description</th>
              </tr>
            </thead>
            <tbody>
              {acl.rules.map((rule, idx) => (
                <tr key={idx} className="table-row">
                  <td className="py-2 px-3 text-slate-600">{idx + 1}</td>
                  <td className="py-2 px-3"><ActionBadge action={rule.action} /></td>
                  <td className="py-2 px-3 font-mono text-slate-300">{rule.from}</td>
                  <td className="py-2 px-3 font-mono text-slate-300">{rule.to}</td>
                  <td className="py-2 px-3 text-slate-500">{rule.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex items-start gap-2 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
            <AlertTriangle size={14} className="text-orange-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-orange-300">
              All ACLs have an implicit <strong>deny any any</strong> at the end.
              This is not shown above but always applies to unmatched traffic.
              Verify with: <code className="text-orange-200">show ip access-lists {acl.name}</code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// SecurityPage
// ──────────────────────────────────────────────────────────
export default function SecurityPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-slide-up">
      <div>
        <h1 className="section-title">Security Policies</h1>
        <p className="section-subtitle">ACLs, SSH hardening, port security, and network segmentation policies</p>
      </div>

      {/* Policy matrix */}
      <div className="glass-card p-5 overflow-x-auto">
        <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
          <Shield size={18} className="text-cyan-400" />
          Security Policy Matrix
        </h2>
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="table-header">
              <th className="text-left py-2 px-3 rounded-l">Source VLAN</th>
              <th className="text-left py-2 px-3">Destination</th>
              <th className="text-left py-2 px-3">Permitted?</th>
              <th className="text-left py-2 px-3 rounded-r">Mechanism</th>
            </tr>
          </thead>
          <tbody>
            {[
              { src: 'IT (VLAN 10)',      dst: 'Any',             ok: true,  mech: 'IT_INBOUND — permit any' },
              { src: 'HR (VLAN 20)',      dst: 'Finance (VLAN 30)',ok: false, mech: 'HR_INBOUND — deny rule' },
              { src: 'HR (VLAN 20)',      dst: 'Servers (VLAN 40)',ok: true,  mech: 'HR_INBOUND — permit any' },
              { src: 'Finance (VLAN 30)', dst: 'HR (VLAN 20)',    ok: false, mech: 'FINANCE_INBOUND — deny rule' },
              { src: 'Finance (VLAN 30)', dst: 'Internet',        ok: false, mech: 'FINANCE_INBOUND — deny any' },
              { src: 'Finance (VLAN 30)', dst: 'Servers (VLAN 40)',ok: true, mech: 'FINANCE_INBOUND — permit servers' },
              { src: 'Guest (VLAN 60)',   dst: 'Any RFC1918',     ok: false, mech: 'GUEST_INBOUND — deny RFC1918' },
              { src: 'Guest (VLAN 60)',   dst: 'Internet',        ok: true,  mech: 'GUEST_INBOUND + NAT' },
              { src: 'MGMT (VLAN 50)',    dst: 'SSH to devices',  ok: true,  mech: 'SSH_MGMT_ACCESS — permit' },
              { src: 'Any other VLAN',    dst: 'SSH to devices',  ok: false, mech: 'SSH_MGMT_ACCESS — deny + log' },
            ].map((row, i) => (
              <tr key={i} className="table-row">
                <td className="py-2 px-3 text-slate-300 font-medium">{row.src}</td>
                <td className="py-2 px-3 text-slate-400">{row.dst}</td>
                <td className="py-2 px-3">
                  <span className={`inline-flex items-center gap-1 font-semibold text-xs
                    ${row.ok ? 'text-emerald-400' : 'text-red-400'}`}>
                    <span>{row.ok ? '✓' : '✗'}</span>
                    {row.ok ? 'Permitted' : 'Denied'}
                  </span>
                </td>
                <td className="py-2 px-3 text-slate-500 font-mono text-xs">{row.mech}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ACL cards */}
      <div>
        <h2 className="font-semibold text-white mb-4">Access Control Lists</h2>
        <div className="space-y-3">
          {aclPolicies.map(acl => (
            <AclCard key={acl.name} acl={acl} />
          ))}
        </div>
      </div>

      {/* Hardening summary */}
      <div className="glass-card p-5">
        <h2 className="font-semibold text-white mb-4">Device Hardening Checklist</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {[
            ['enable secret (MD5 hash) — not enable password',      true],
            ['SSH Version 2 only on all VTY lines',                 true],
            ['Telnet disabled (transport input ssh)',                true],
            ['RSA key 2048-bit minimum',                            true],
            ['Console timeout: 5 minutes',                          true],
            ['service password-encryption applied',                 true],
            ['MOTD banner on all devices',                          true],
            ['no ip domain-lookup on all devices',                  true],
            ['Unused switch ports shutdown + VLAN 99',              true],
            ['Port security on Finance and Server ports',           true],
            ['BPDUGuard enabled on all access ports',               true],
            ['Native VLAN ≠ VLAN 1 (using VLAN 50)',                true],
            ['SSH access-class restricts VTY access',               true],
            ['AUX port disabled on routers',                        true],
            ['Logging buffered + timestamps configured',            true],
          ].map(([item, done]) => (
            <div key={item as string} className="flex items-center gap-2 py-1">
              <span className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 text-xs
                ${done ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                {done ? '✓' : '✗'}
              </span>
              <span className="text-slate-300">{item as string}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
