export default function Header() {
  return (
    <header className="border-b border-line bg-surface/70 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-ink flex items-center justify-center relative overflow-hidden">
            <div className="w-full h-[2px] bg-scan absolute animate-scanline" />
            <span className="text-paper font-display font-semibold text-sm">S</span>
          </div>
          <div>
            <h1 className="font-display font-semibold text-lg leading-none text-ink">
              Scanlight
            </h1>
            <p className="text-xs text-inkmuted leading-none mt-1">AI resume scanner</p>
          </div>
        </div>
        <p className="hidden sm:block text-xs font-mono text-inkmuted">
          local keyword engine · no data leaves your machine
        </p>
      </div>
    </header>
  );
}
