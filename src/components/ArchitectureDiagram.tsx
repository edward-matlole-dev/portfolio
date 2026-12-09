export function ArchitectureDiagram({ compact = false }: { compact?: boolean }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            System Topology
          </p>
          <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
            SA Health+ Two-App, Zero-Trust Backend Architecture
          </h3>
        </div>
        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
          PostgreSQL 17 · 37/37 RLS
        </span>
      </div>

      {/* Top Tier: Two Clients */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--text)]">Staff Clinical Web Portal</span>
            <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-text)]">
              Next.js 16
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            21 protected routes for Reception, Nurse, Clinic Admin &amp; Super Admin. Enforced per-request nonce CSP in{' '}
            <code className="font-mono text-[11px] text-[var(--text)]">src/proxy.ts</code> + PBKDF2 / AES-256-GCM
            IndexedDB offline vault.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--text)]">Patient Mobile &amp; Web App</span>
            <span className="rounded bg-[var(--secondary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--secondary)]">
              Expo SDK 58
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
            13 screens across 5 South African languages (en, zu, st, xh, af). Live queue room-call alerts, offline home
            clinic hours, self-service OTP PIN recovery &amp; POPIA transfer consent.
          </p>
        </div>
      </div>

      {/* Connector */}
      <div className="my-2.5 flex items-center justify-center gap-3 text-[11px] font-mono text-[var(--text-muted)]">
        <span className="h-px flex-1 bg-[var(--border)]" />
        <span>TLS · Explicit Auth · Realtime · ES256 Leases</span>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>

      {/* Middle Tier: Edge & API Layer */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <p className="font-mono text-[11px] font-bold text-[var(--accent-text)]">11 Deno Edge Functions</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Staff/patient provisioning, ES256 offline leases, FIFO offline sync, OTP reset &amp; safe SMS reminders.
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <p className="font-mono text-[11px] font-bold text-[var(--accent-text)]">38 Client RPCs · 60 DEFINER</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Atomic <code className="font-mono text-[10px]">log_visit()</code>, blind transfer tokens, 7 cascading geo
            analytics RPCs (&lt;5 suppressed).
          </p>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <p className="font-mono text-[11px] font-bold text-[var(--accent-text)]">6 Realtime Publications</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Live clinic queue tickets, room calls, nurse-patient messaging, appointment requests &amp; file transfers.
          </p>
        </div>
      </div>

      {/* Bottom Tier: PostgreSQL 17 Core */}
      {!compact ? (
        <div className="mt-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-[var(--accent-text)]">
              PostgreSQL 17 · 68 Migrations · 37 Public RLS Tables + private.offline_hmac_keys
            </span>
            <span className="font-mono text-[11px] font-semibold text-[var(--text)]">
              14/14 Live-DB Verification Suites
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text)]/90">
            Zero-PHI admin isolation · Immutable <code className="font-mono text-[11px]">recorded_clinic_id</code>{' '}
            provenance · 116 DoH e-TIC indicators · 89/89 SA STG vitals parity · Daily artifact cleanup via{' '}
            <code className="font-mono text-[11px]">purge_expired_operational_artifacts()</code>.
          </p>
        </div>
      ) : null}
    </div>
  )
}
