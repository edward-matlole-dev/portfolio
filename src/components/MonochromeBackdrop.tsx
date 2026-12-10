export function MonochromeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Subtle monochrome top tonal wash for quiet architectural depth */}
      <div
        className="absolute inset-x-0 top-0 h-[560px] dark:hidden"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(17, 24, 39, 0.055) 0%, rgba(243, 244, 246, 0.35) 45%, rgba(255, 255, 255, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 hidden h-[560px] dark:block"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 45%, rgba(10, 10, 10, 0) 100%)',
        }}
      />

      {/* Precision 1px vertical architectural margin rails aligned to max-w-6xl */}
      <div className="mx-auto h-full max-w-6xl border-x border-[var(--border)]/50" />
    </div>
  )
}
