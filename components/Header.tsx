import Image from "next/image";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 lg:px-0 lg:h-20">
        
        {/* Left: Branding */}
        <a href="/" className="group flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
            <Image
              unoptimized
              src="/img/logo.svg"
              alt="DevSeek Logo"
              width={24}
              height={24}
              // Invert the black logo to white
              className="brightness-0 invert opacity-90"
              style={{ height: "auto" }}
            />
          </div>
          <span className="hidden sm:block text-xl font-bold tracking-widest uppercase font-mono text-slate-200">
            Dev<span className="text-violet-400">Seek</span>
          </span>
        </a>

        {/* Right: Meta / Status Badge */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-slate-400">Systems Online</span>
          </div>
          
          <div className="flex items-center justify-center rounded-md border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 shadow-sm">
            <span className="text-xs font-mono font-medium text-violet-300">
              v1.0.0-beta
            </span>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;