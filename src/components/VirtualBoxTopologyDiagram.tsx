export function VirtualBoxTopologyDiagram() {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-subtle)] uppercase">
            Network Topology
          </p>
          <h3 className="mt-0.5 text-sm font-bold tracking-tight text-[var(--text)] sm:text-base">
            Isolated Oracle VirtualBox Multi-VM Lab &amp; pfSense Segmentation
          </h3>
        </div>
        <span className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)]">
          Internal / Host-Only · Zero Host Leak
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#07111b]">
        <svg
          viewBox="0 0 960 450"
          role="img"
          aria-label="Isolated Oracle VirtualBox network topology showing Host Machine boundary, pfSense Firewall and Router gateway, Kali Linux Auditing Subnet, Hardened Ubuntu Target, and Metasploitable plus DVWA Vulnerable Practice Targets"
          className="h-auto w-full"
        >
          <defs>
            <pattern id="vb-grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1e3348" strokeWidth="0.7" opacity="0.45" />
            </pattern>
            <linearGradient id="pf-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>

          <rect width="960" height="450" fill="#07111b" />
          <rect width="960" height="450" fill="url(#vb-grid)" />

          {/* Outer Isolation Boundary */}
          <rect
            x="24"
            y="20"
            width="912"
            height="410"
            rx="16"
            fill="#0b1623"
            fillOpacity="0.82"
            stroke="#14b8a6"
            strokeWidth="1.5"
            strokeDasharray="7 5"
          />
          <text x="44" y="46" fill="#5eead4" fontSize="11" fontFamily="monospace" fontWeight="700">
            ORACLE VIRTUALBOX SANDBOX BOUNDARY · INTERNAL NETWORK &amp; HOST-ONLY ISOLATION (NO BRIDGED LAN LEAKAGE)
          </text>

          {/* Host OS Management Plane */}
          <rect x="330" y="64" width="300" height="54" rx="10" fill="#112235" stroke="#334155" strokeWidth="1.2" />
          <text x="480" y="87" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="sans-serif" fontWeight="700">
            Host Workstation (Windows · VirtualBox)
          </text>
          <text x="480" y="105" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            VM Snapshots · Host-Only Mgmt · Strictly Isolated
          </text>

          {/* Connector Host -> pfSense */}
          <line x1="480" y1="118" x2="480" y2="152" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="408" y="124" width="144" height="18" rx="4" fill="#07111b" stroke="#0369a1" strokeWidth="0.9" />
          <text x="480" y="136" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Controlled Gateway / Mgmt
          </text>

          {/* pfSense Gateway */}
          <rect x="295" y="152" width="370" height="74" rx="12" fill="url(#pf-grad)" />
          <rect x="297" y="154" width="366" height="70" rx="10" fill="#0d2233" fillOpacity="0.82" stroke="#2dd4bf" strokeWidth="1.2" />
          <text x="480" y="180" textAnchor="middle" fill="#ffffff" fontSize="15" fontFamily="sans-serif" fontWeight="800">
            pfSense Virtual Firewall &amp; Router
          </text>
          <text x="480" y="199" textAnchor="middle" fill="#99f6e4" fontSize="10.5" fontFamily="monospace">
            Inter-VLAN / Subnet Routing · Stateful Firewall Rules
          </text>
          <text x="480" y="215" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
            Allow / Deny Policy Verification · Zone Segmentation
          </text>

          {/* Branch Connectors */}
          <path d="M 380 226 L 380 258 L 195 258 L 195 282" fill="none" stroke="#38bdf8" strokeWidth="2" />
          <path d="M 480 226 L 480 282" fill="none" stroke="#14b8a6" strokeWidth="2" />
          <path d="M 580 226 L 580 258 L 765 258 L 765 282" fill="none" stroke="#f59e0b" strokeWidth="2" />

          {/* Subnet Badges on branches */}
          <rect x="115" y="247" width="160" height="20" rx="5" fill="#07111b" stroke="#38bdf8" strokeWidth="1" />
          <text x="195" y="261" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Internal Net · Audit Zone
          </text>

          <rect x="394" y="247" width="172" height="20" rx="5" fill="#07111b" stroke="#14b8a6" strokeWidth="1" />
          <text x="480" y="261" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontFamily="monospace">
            Internal Net · Hardened Zone
          </text>

          <rect x="676" y="247" width="178" height="20" rx="5" fill="#07111b" stroke="#f59e0b" strokeWidth="1" />
          <text x="765" y="261" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace">
            Internal Net · Vulnerable Zone
          </text>

          {/* Node 1: Kali Linux */}
          <rect x="55" y="282" width="280" height="126" rx="12" fill="#0f1f30" stroke="#38bdf8" strokeWidth="1.4" />
          <rect x="69" y="294" width="106" height="18" rx="4" fill="#0369a1" fillOpacity="0.35" />
          <text x="122" y="306" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            AUDITING NODE
          </text>
          <text x="69" y="330" fill="#f8fafc" fontSize="14" fontFamily="sans-serif" fontWeight="700">
            Kali Linux Workstation
          </text>
          <text x="69" y="350" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Nmap port &amp; service recon
          </text>
          <text x="69" y="368" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Wireshark live PCAP inspection
          </text>
          <text x="69" y="386" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Vulnerability &amp; web app audits
          </text>

          {/* Node 2: Hardened Ubuntu */}
          <rect x="350" y="282" width="260" height="126" rx="12" fill="#0f1f30" stroke="#14b8a6" strokeWidth="1.4" />
          <rect x="364" y="294" width="118" height="18" rx="4" fill="#0f766e" fillOpacity="0.35" />
          <text x="423" y="306" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            DEFENSIVE TARGET
          </text>
          <text x="364" y="330" fill="#f8fafc" fontSize="14" fontFamily="sans-serif" fontWeight="700">
            Ubuntu Server / Host
          </text>
          <text x="364" y="350" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Hardened SSH &amp; services
          </text>
          <text x="364" y="368" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • UFW / iptables verification
          </text>
          <text x="364" y="386" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Auth &amp; firewall log analysis
          </text>

          {/* Node 3: Metasploitable + DVWA */}
          <rect x="625" y="282" width="280" height="126" rx="12" fill="#0f1f30" stroke="#f59e0b" strokeWidth="1.4" />
          <rect x="639" y="294" width="136" height="18" rx="4" fill="#b45309" fillOpacity="0.35" />
          <text x="707" y="306" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            CONTROLLED TARGETS
          </text>
          <text x="639" y="330" fill="#f8fafc" fontSize="14" fontFamily="sans-serif" fontWeight="700">
            Metasploitable &amp; DVWA
          </text>
          <text x="639" y="350" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Service misconfiguration labs
          </text>
          <text x="639" y="368" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • OWASP Top 10 (SQLi, XSS, Auth)
          </text>
          <text x="639" y="386" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">
            • Patch &amp; firewall mitigation checks
          </text>
        </svg>
      </div>
    </div>
  )
}
