export function ArchitectureDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-subtle)] uppercase">
            System Topology
          </p>
          <h3 className="mt-0.5 text-sm font-bold tracking-tight text-[var(--text)] sm:text-base">
            SA Health+ Dual-Client, Zero Trust Backend
          </h3>
        </div>
        <span className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-muted)]">
          PostgreSQL 17 · 37/37 RLS
        </span>
      </div>

      {/* Top Tier: Two Clients */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--text)]">Staff Clinical Web Portal</span>
            <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text)]">
              Next.js 16
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            21 protected routes for Reception, Nurse, Clinic Admin &amp; Super Admin. Enforced nonce CSP on every request in{' '}
            <code className="font-mono text-[11px] text-[var(--text)]">src/proxy.ts</code> + PBKDF2 / AES-256-GCM
            IndexedDB offline vault.
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[var(--text)]">Patient Mobile &amp; Web App</span>
            <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text)]">
              Expo SDK 58
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            13 screens across 5 South African languages (en, zu, st, xh, af). Live queue room call alerts, offline home
            clinic hours, self service OTP PIN recovery &amp; POPIA transfer consent.
          </p>
        </div>
      </div>

      {/* Connector */}
      <div className="my-3 flex items-center justify-center gap-3 font-mono text-[10.5px] text-[var(--text-subtle)]">
        <span className="h-px flex-1 bg-[var(--border)]" />
        <span>TLS · Explicit Auth · Realtime · ES256 Leases</span>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>

      {/* Middle Tier: Edge & API Layer */}
      <div className="grid divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-3">
          <p className="font-mono text-[11px] font-semibold text-[var(--text)]">11 Deno Edge Functions</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Provisioning, ES256 offline leases, FIFO sync, OTP reset &amp; safe SMS reminders.
          </p>
        </div>
        <div className="p-3">
          <p className="font-mono text-[11px] font-semibold text-[var(--text)]">38 RPCs · 60 DEFINER</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Atomic <code className="font-mono text-[10px]">log_visit()</code>, blind transfer tokens, 7 geo analytics
            RPCs (&lt;5 suppressed).
          </p>
        </div>
        <div className="p-3">
          <p className="font-mono text-[11px] font-semibold text-[var(--text)]">6 Realtime Channels</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            Live queue tickets, room calls, nurse messaging, appointments &amp; file transfers.
          </p>
        </div>
      </div>

      {/* Bottom Tier: PostgreSQL 17 Core */}
      {!compact ? (
        <div className="mt-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[var(--text)]">
              PostgreSQL 17 · 68 Migrations · 37 Public RLS Tables + private.offline_hmac_keys
            </span>
            <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
              14/14 Live Database Verification Suites
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            Strict admin isolation from patient data · Immutable <code className="font-mono text-[11px]">recorded_clinic_id</code>{' '}
            provenance · 116 DoH e-TIC indicators · 89/89 SA STG vitals parity · Daily cleanup via{' '}
            <code className="font-mono text-[11px]">purge_expired_operational_artifacts()</code>.
          </p>
        </div>
      ) : null}
    </div>
  )
}
