import Image from "next/image";
import SourceCard from "./SourceCard";
import { SearchResults } from "@/utils/sharedTypes";

export default function Sources({
  sources,
  isLoading,
}: {
  sources: SearchResults[];
  isLoading: boolean;
}) {
  return (
    <div className="w-full rounded-2xl border border-slate-800/60 bg-slate-900/40 p-5 lg:p-8 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-violet-500/20 mb-6">
      
      {/* Header Row */}
      <div className="flex items-center gap-3 pb-4 border-b border-slate-800/50 mb-5">
        <div className="flex shrink-0 items-center justify-center h-8 w-8 rounded-full bg-violet-500/10 border border-violet-500/20">
          <Image
            unoptimized
            src="/img/sources.svg"
            alt="sources"
            width={16}
            height={16}
            className="brightness-0 invert opacity-90"
          />
        </div>
        <h3 className="text-xs font-bold tracking-widest uppercase text-violet-400">
          Knowledge Sources
        </h3>
      </div>

      {/* Grid Container */}
      <div className="flex w-full flex-wrap content-center items-center gap-3 md:gap-4">
        {isLoading ? (
          /* Upgraded Dark Mode Loading Skeletons matching the height of the new SourceCard */
          <>
            <div className="h-[84px] w-full md:w-[220px] animate-pulse rounded-xl bg-slate-800/50 border border-slate-800/80" />
            <div className="h-[84px] w-full md:w-[220px] animate-pulse rounded-xl bg-slate-800/50 border border-slate-800/80" />
            <div className="h-[84px] w-full md:w-[220px] animate-pulse rounded-xl bg-slate-800/50 border border-slate-800/80" />
            <div className="h-[84px] w-full md:w-[220px] animate-pulse rounded-xl bg-slate-800/50 border border-slate-800/80" />
          </>
        ) : sources.length > 0 ? (
          sources.map((source) => (
            <SourceCard source={source} key={source.url} />
          ))
        ) : (
          /* Sleek Empty State */
          <div className="flex w-full items-center justify-center py-6 text-sm font-mono text-slate-500">
            No external sources retrieved for this query.
          </div>
        )}
      </div>
    </div>
  );
}