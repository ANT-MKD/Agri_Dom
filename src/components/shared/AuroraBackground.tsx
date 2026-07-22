/** Fond aurora animé — sans glassmorphism */
export function AuroraBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div
        className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-emerald-600/15 blur-[100px] dark:bg-emerald-600/12"
        style={{ animation: 'float 8s ease-in-out infinite' }}
      />
      <div
        className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[120px]"
        style={{ animation: 'float 12s ease-in-out infinite 2s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-blue-500/8 blur-[90px]"
        style={{ animation: 'float 10s ease-in-out infinite 1s' }}
      />
    </div>
  );
}
