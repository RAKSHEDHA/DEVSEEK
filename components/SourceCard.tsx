import { SearchResults } from "@/utils/sharedTypes";
import Image from "next/image";

const SourceCard = ({ source }: { source: SearchResults }) => {
  // Helper to extract a clean domain name (e.g., "github.com" instead of the massive full URL)
  const getCleanDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace('www.', '');
    } catch {
      return url;
    }
  };

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      // Upgraded to a fully clickable card with glassmorphism and hover-lift effects
      className="group flex h-[84px] w-full items-center gap-3 rounded-xl border border-slate-800/60 bg-slate-900/40 px-3 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-violet-500/10 md:w-auto"
    >
      {/* Favicon Container: Styled like a sleek app icon box */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-950 border border-slate-800/80 p-1.5 shadow-inner transition-colors group-hover:border-violet-500/30">
        <Image
          unoptimized
          src={`https://www.google.com/s2/favicons?domain=${source.url}&sz=128`}
          alt={source.url}
          className="rounded-sm opacity-90 transition-opacity group-hover:opacity-100"
          width={28}
          height={28}
        />
      </div>
      
      {/* Text Content */}
      <div className="flex w-[190px] flex-col justify-center gap-1.5 overflow-hidden">
        {/* Title: Line-clamped for consistency, turns violet on hover */}
        <h6 className="line-clamp-2 text-sm font-semibold tracking-tight text-slate-200 transition-colors group-hover:text-violet-300">
          {source.title}
        </h6>
        
        {/* Domain Name: Uses monospace font to signal technical context */}
        <span className="truncate text-[11px] font-mono tracking-wide text-slate-500 transition-colors group-hover:text-slate-400">
          {getCleanDomain(source.url)}
        </span>
      </div>
    </a>
  );
};

export default SourceCard;