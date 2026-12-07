import { useState } from 'react';
import { Search } from 'lucide-react';
import { vlans, devices } from '../data/networkData';

// ──────────────────────────────────────────────────────────
// VLAN color dot component
// ──────────────────────────────────────────────────────────
function VlanDot({ color }: { color: string }) {
  return (
    <span
      className="inline-block w-3 h-3 rounded-full flex-shrink-0"
      style={{ backgroundColor: color }}
    />
  );
}

export default function VlanPage() {
  const [search, setSearch] = useState('');
  const [selectedVlan, setSelectedVlan] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'vlans' | 'devices'>('vlans');

  const filteredVlans = vlans.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.subnet.includes(search) ||
    v.id.toString().includes(search)
  );

  const filteredDevices = devices.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.role.toLowerCase().includes(search.toLowerCase())
  );

  const selected = selectedVlan ? vlans.find(v => v.id === selectedVlan) : null;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-slide-up">
      <div>
        <h1 className="section-title">VLANs &amp; IP Addressing</h1>
        <p className="section-subtitle">Complete VLAN plan and IP addressing for all subnets</p>
      </div>

      {/* Search + tabs */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="vlan-search"
            type="text"
            placeholder="Search VLAN name, subnet, or ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
        </div>
        <div className="flex rounded-lg overflow-hidden border border-white/10">
          {(['vlans', 'devices'] as const).map(tab => (
            <button
              key={tab}
              id={`tab-${tab}`}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors capitalize
                ${activeTab === tab ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-slate-200 bg-transparent'}`}
            >
              {tab === 'vlans' ? 'VLANs' : 'Devices'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'vlans' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* VLAN list */}
          <div className="lg:col-span-2 space-y-2">
            {filteredVlans.map(vlan => (
              <button
                key={vlan.id}
                id={`vlan-card-${vlan.id}`}
                onClick={() => setSelectedVlan(vlan.id === selectedVlan ? null : vlan.id)}
                className={`
                  w-full text-left rounded-xl border p-4 transition-all duration-200
                  ${selectedVlan === vlan.id
                    ? 'border-cyan-500/50 bg-cyan-500/10'
                    : 'glass-card hover:border-white/20'
                  }
                `}
              >
                <div className="flex items-center gap-3 mb-2">
                  <VlanDot color={vlan.color} />
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-white/10 rounded text-slate-300">
                    VLAN {vlan.id}
                  </span>
                  <span className="font-semibold text-white text-sm">{vlan.name}</span>
                  <span className="ml-auto font-mono text-sm text-cyan-400">{vlan.subnet}</span>
                </div>
                <p className="text-xs text-slate-500 ml-6">{vlan.purpose}</p>

                {selectedVlan === vlan.id && (
                  <div className="mt-4 ml-6 grid grid-cols-2 gap-3 text-xs animate-fade-in">
                    {[
                      { label: 'Gateway',    value: vlan.gateway },
                      { label: 'DHCP Range', value: vlan.dhcpRange },
                      { label: 'Hosts',      value: vlan.hosts.join(', ') || 'None' },
                      { label: 'Broadcast',  value: vlan.subnet.replace('/24', '.255').replace('/25', '.127') },
                    ].map(f => (
                      <div key={f.label}>
                        <p className="text-slate-500 mb-0.5">{f.label}</p>
                        <p className="text-slate-200 font-mono">{f.value}</p>
                      </div>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Side panel — VLAN detail or full table */}
          <div className="space-y-4">
            {selected ? (
              <div className="glass-card p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <VlanDot color={selected.color} />
                  <h3 className="font-bold text-white">VLAN {selected.id}</h3>
                </div>
                <div className="space-y-3 text-sm">
                  {[
                    { label: 'Name',       value: selected.name },
                    { label: 'Subnet',     value: selected.subnet },
                    { label: 'Gateway',    value: selected.gateway },
                    { label: 'DHCP Range', value: selected.dhcpRange },
                  ].map(f => (
                    <div key={f.label} className="flex justify-between gap-2">
                      <span className="text-slate-500">{f.label}</span>
                      <span className="text-right font-mono text-slate-200">{f.value}</span>
                    </div>
                  ))}
                  <div>
                    <p className="text-slate-500 mb-1">Devices</p>
                    {selected.hosts.length > 0
                      ? selected.hosts.map(h => (
                          <span key={h} className="inline-block px-2 py-0.5 bg-white/5 border border-white/10 rounded text-xs text-slate-300 mr-1 mb-1">{h}</span>
                        ))
                      : <span className="text-slate-600 text-xs">No active hosts</span>
                    }
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <p className="text-slate-500 mb-1">Purpose</p>
                    <p className="text-slate-300 text-xs leading-relaxed">{selected.purpose}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-card p-5">
                <h3 className="font-semibold text-white mb-3 text-sm">Quick Reference</h3>
                <div className="space-y-2">
                  {vlans.slice(0, 8).map(v => (
                    <div key={v.id} className="flex items-center gap-2 text-xs">
                      <VlanDot color={v.color} />
                      <span className="text-slate-500 w-8">V{v.id}</span>
                      <span className="text-slate-300 font-mono">{v.gateway}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* P2P links */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-white mb-3 text-sm">Point-to-Point Links</h3>
              <div className="space-y-3 text-xs">
                {[
                  { name: 'HQ ↔ Branch', subnet: '10.10.10.0/30', hq: '10.10.10.1', branch: '10.10.10.2' },
                  { name: 'HQ ↔ ISP', subnet: '203.0.113.0/30', hq: '203.0.113.2', branch: '203.0.113.1' },
                ].map(l => (
                  <div key={l.name} className="border border-white/10 rounded-lg p-3">
                    <p className="font-semibold text-white mb-1">{l.name}</p>
                    <p className="font-mono text-cyan-400 mb-1">{l.subnet}</p>
                    <div className="flex justify-between text-slate-400">
                      <span>HQ: {l.hq}</span>
                      <span>{l.branch}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'devices' && (
        <div className="space-y-3">
          {filteredDevices.map(dev => (
            <div key={dev.name} className="glass-card p-5">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold text-xs
                  ${dev.type === 'router' ? 'bg-cyan-500/30 border border-cyan-500/50'
                    : dev.type === 'switch' ? 'bg-blue-500/30 border border-blue-500/50'
                    : dev.type === 'server' ? 'bg-green-500/30 border border-green-500/50'
                    : 'bg-slate-500/30 border border-slate-500/50'}`}
                >
                  {dev.type === 'router' ? 'RTR' : dev.type === 'switch' ? 'SW' : dev.type === 'server' ? 'SRV' : 'PC'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-bold text-white">{dev.name}</h3>
                    <span className="text-xs text-slate-500">{dev.model}</span>
                    <span className="ml-auto font-mono text-xs text-cyan-400">{dev.managementIp}</span>
                  </div>
                  <p className="text-sm text-slate-400 mb-3">{dev.role}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="table-header">
                          <th className="text-left py-1.5 px-2 rounded-l">Interface</th>
                          <th className="text-left py-1.5 px-2">IP / Mode</th>
                          <th className="text-left py-1.5 px-2 rounded-r">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dev.interfaces.map(iface => (
                          <tr key={iface.name} className="table-row">
                            <td className="py-1.5 px-2 font-mono text-slate-300">{iface.name}</td>
                            <td className="py-1.5 px-2 font-mono text-cyan-400">{iface.ip}</td>
                            <td className="py-1.5 px-2 text-slate-500">{iface.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
