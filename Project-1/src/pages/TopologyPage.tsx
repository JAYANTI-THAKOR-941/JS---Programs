import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import topologyImg from '../../topology/network-topology.png';

export default function TopologyPage() {
  const [zoom, setZoom] = useState(1);

  const handleZoomIn  = () => setZoom(z => Math.min(z + 0.2, 3));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.2, 0.4));
  const handleReset   = () => setZoom(1);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-slide-up">
      <div>
        <h1 className="section-title">Network Topology</h1>
        <p className="section-subtitle">
          Enterprise logical topology — HQ, Branch, ISP zones with VLAN zones, subnets, and device labels
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 glass-card p-1 rounded-lg">
          <button
            id="zoom-in"
            onClick={handleZoomIn}
            className="p-2 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Zoom in"
          >
            <ZoomIn size={16} />
          </button>
          <span className="text-xs text-slate-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button
            id="zoom-out"
            onClick={handleZoomOut}
            className="p-2 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Zoom out"
          >
            <ZoomOut size={16} />
          </button>
          <button
            id="zoom-reset"
            onClick={handleReset}
            className="p-2 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Reset zoom"
          >
            <RotateCcw size={14} />
          </button>
        </div>
        <span className="text-xs text-slate-500">Scroll to pan inside the topology viewer</span>
      </div>

      {/* Topology Viewer */}
      <div className="glass-card overflow-auto rounded-xl" style={{ maxHeight: '70vh' }}>
        <div
          className="transition-transform duration-200 origin-top-left"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center top' }}
        >
          <img
            src={topologyImg}
            alt="Enterprise Network Topology Diagram showing HQ, Branch and ISP zones with all devices, VLANs, subnets and connections"
            className="w-full object-contain"
          />
        </div>
      </div>

      {/* Topology summary table */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: 'HQ Zone', items: ['HQ-ROUTER (ISR 4321)', 'HQ-CORE-SW (Cat 3560)', 'HQ-ACCESS-SW1 (2960)', 'HQ-ACCESS-SW2 (2960 — Server Room)', '17 end hosts'], color: 'border-cyan-500/30 bg-cyan-500/5' },
          { title: 'Branch Zone', items: ['BRANCH-ROUTER (ISR 2911)', 'BRANCH-SW (Cat 2960)', 'BR-PC-1, BR-PC-2', 'VLAN 70 (Users) + VLAN 80 (MGMT)', 'OSPF routed to HQ'], color: 'border-green-500/30 bg-green-500/5' },
          { title: 'ISP / Internet', items: ['ISP-ROUTER (Router-PT)', 'WAN: 203.0.113.0/30', 'INTERNET-PC (simulated)', 'HQ NAT Public IP: 203.0.113.2', 'Simulated — not real internet'], color: 'border-red-500/30 bg-red-500/5' },
        ].map(zone => (
          <div key={zone.title} className={`rounded-xl border p-4 ${zone.color}`}>
            <h3 className="font-semibold text-white mb-3">{zone.title}</h3>
            <ul className="space-y-1.5">
              {zone.items.map(item => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                  <span className="text-cyan-500 mt-0.5">›</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Connection legend */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-white mb-4">Connection Types</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {[
            { label: 'LACP EtherChannel',     desc: 'HQ-CORE-SW ↔ HQ-ACCESS-SW1 (Fa0/23-24 → Po1)', color: 'bg-cyan-400' },
            { label: '802.1Q Trunk',          desc: 'All switch-to-router and switch-to-switch uplinks', color: 'bg-blue-400' },
            { label: 'OSPF WAN Link /30',     desc: 'HQ-ROUTER ↔ BRANCH-ROUTER (10.10.10.0/30)', color: 'bg-green-400' },
            { label: 'NAT/PAT WAN to ISP',   desc: 'HQ-ROUTER Gi0/0/0 ↔ ISP-ROUTER (203.0.113.0/30)', color: 'bg-red-400' },
          ].map(c => (
            <div key={c.label} className="flex items-start gap-3">
              <span className={`w-3 h-3 rounded-full ${c.color} mt-1 flex-shrink-0`} />
              <div>
                <p className="font-medium text-white">{c.label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
