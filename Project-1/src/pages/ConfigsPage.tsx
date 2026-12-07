import { useState } from 'react';
import { Copy, Check, ChevronDown, ChevronUp, Terminal } from 'lucide-react';
import { configFiles } from '../data/networkData';

// ──────────────────────────────────────────────────────────
// Copy-to-clipboard button
// ──────────────────────────────────────────────────────────
function CopyButton({ text, id }: { text: string; id: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <button
      id={id}
      onClick={handleCopy}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all
        ${copied
          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
          : 'bg-white/5 text-slate-400 border border-white/10 hover:text-white hover:border-white/20'
        }`}
      title="Copy configuration"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

// ──────────────────────────────────────────────────────────
// Config card
// ──────────────────────────────────────────────────────────
function ConfigCard({ config, defaultOpen }: { config: typeof configFiles[0]; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="glass-card overflow-hidden rounded-xl">
      {/* Header */}
      <button
        id={`config-toggle-${config.id}`}
        onClick={() => setOpen(p => !p)}
        className="w-full flex items-center gap-3 px-5 py-4 hover:bg-white/5 transition-colors text-left"
      >
        <div className="w-9 h-9 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
          <Terminal size={16} className="text-cyan-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-white">{config.device}</p>
          <p className="text-xs text-slate-500">{config.role} — <code className="text-cyan-600">{config.filename}</code></p>
        </div>
        {open ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
      </button>

      {open && (
        <div className="px-5 pb-5 animate-fade-in">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-500">
              Cisco IOS CLI — Enter in <code className="text-cyan-500">configure terminal</code> mode
            </span>
            <CopyButton text={config.content} id={`copy-${config.id}`} />
          </div>
          <pre className="code-block text-xs leading-relaxed whitespace-pre-wrap overflow-x-auto max-h-[500px] overflow-y-auto">
            <code>{config.content}</code>
          </pre>
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-xs text-amber-300">
              📁 Full configuration in <code className="text-amber-200">/configs/{config.filename}</code> —
              this is a condensed preview. Copy the complete file for Packet Tracer.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// ConfigsPage
// ──────────────────────────────────────────────────────────
export default function ConfigsPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-slide-up">
      <div>
        <h1 className="section-title">Device Configurations</h1>
        <p className="section-subtitle">Complete Cisco IOS CLI configurations for all network devices</p>
      </div>

      {/* Important notes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        {[
          { title: 'How to Apply', body: 'Enter enable → configure terminal, paste the commands, then run end → write memory', color: 'border-cyan-500/30 bg-cyan-500/10' },
          { title: 'SSH Keys', body: 'Run "crypto key generate rsa modulus 2048" AFTER setting ip domain-name. Keys are generated at runtime, not stored in configs.', color: 'border-purple-500/30 bg-purple-500/10' },
          { title: 'Order Matters', body: 'Apply VLANs before trunk ports. Configure OSPF after interfaces are up. Apply ACLs after routing is tested.', color: 'border-orange-500/30 bg-orange-500/10' },
        ].map(n => (
          <div key={n.title} className={`rounded-xl border p-4 ${n.color}`}>
            <p className="font-semibold text-white mb-1">{n.title}</p>
            <p className="text-slate-400 text-xs leading-relaxed">{n.body}</p>
          </div>
        ))}
      </div>

      {/* Quick verification commands */}
      <div className="glass-card p-5">
        <h2 className="font-semibold text-white mb-3">Essential Verification Commands</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
          {[
            ['show ip interface brief',    'All interface IPs and states'],
            ['show ip route',              'Routing table (S*, O, C, L routes)'],
            ['show ip ospf neighbor',      'OSPF adjacency states'],
            ['show vlan brief',            'VLAN database and port assignments'],
            ['show interfaces trunk',      'Trunk ports and allowed VLANs'],
            ['show ip nat translations',   'Active NAT/PAT translation table'],
            ['show ip access-lists',       'ACL rules with hit counters'],
            ['show etherchannel summary',  'EtherChannel bundle status'],
            ['show spanning-tree',         'STP root bridge and port roles'],
            ['show port-security',         'Port security status and violations'],
            ['show ip dhcp binding',       'DHCP leases and MAC mappings'],
            ['show ip ssh',                'SSH version and session info'],
          ].map(([cmd, desc]) => (
            <div key={cmd} className="flex gap-2 items-start p-2 bg-[#010b1a] rounded border border-white/5">
              <code className="text-green-400 text-xs flex-1">{cmd}</code>
              <span className="text-slate-600 text-xs text-right">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Config files */}
      <div className="space-y-4">
        {configFiles.map((cfg, i) => (
          <ConfigCard key={cfg.id} config={cfg} defaultOpen={i === 0} />
        ))}
      </div>
    </div>
  );
}
