/**
 * Placeholder venue branding shown on the login page.
 * Styled to resemble a nightclub / venue admin portal.
 */
export function VenueLogo() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {/* Logo placeholder — replace with a real asset if desired */}
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full border border-violet-400/30 bg-violet-950/50 shadow-lg shadow-violet-900/20"
        aria-hidden="true"
      >
        <span className="text-2xl font-bold tracking-tight text-violet-300">
          NV
        </span>
      </div>

      <div>
        <h1 className="text-2xl font-semibold tracking-wide text-white">
          NOIR VELVET
        </h1>
        <p className="mt-1 text-sm uppercase tracking-[0.2em] text-zinc-400">
          Venue Admin Portal
        </p>
      </div>
    </div>
  );
}
