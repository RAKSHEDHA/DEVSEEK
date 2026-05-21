import Image from "next/image";

const SimilarTopics = ({
  similarQuestions,
  handleDisplayResult,
  reset,
}: {
  similarQuestions: string[];
  handleDisplayResult: (item: string) => void;
  reset: () => void;
}) => {
  return (
    <div className="w-full rounded-2xl border border-slate-800/60 bg-slate-900/40 p-5 lg:p-8 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-violet-500/20 mt-6">
      <div className="flex w-full items-start gap-4">
        
        {/* Desktop Icon: Placed in a subtle glowing violet circle to match Answer.tsx */}
        <div className="hidden lg:flex mt-1 shrink-0 items-center justify-center h-8 w-8 rounded-full bg-violet-500/10 border border-violet-500/20">
          <Image
            unoptimized
            src="/img/similarTopics.svg"
            alt="Similar Topics"
            width={16}
            height={16}
            className="brightness-0 invert opacity-90"
          />
        </div>

        <div className="w-full flex-1">
          {/* Header Row */}
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800/50 mb-4">
            {/* Mobile Icon */}
            <Image
              unoptimized
              src="/img/similarTopics.svg"
              alt="Similar Topics"
              width={20}
              height={20}
              className="block lg:hidden brightness-0 invert opacity-80"
            />
            <h3 className="text-xs font-bold tracking-widest uppercase text-violet-400">
              Related Technical Queries
            </h3>
          </div>

          <div className="w-full space-y-2">
            {similarQuestions.length > 0 ? (
              similarQuestions.map((item, index) => (
                <button
                  key={item}
                  onClick={() => {
                    reset();
                    handleDisplayResult(item);
                  }}
                  // Upgraded from basic lines to interactive hover-pill blocks
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-transparent p-3 text-left transition-all duration-200 hover:border-violet-500/30 hover:bg-slate-800/60 hover:shadow-sm"
                >
                  <div className="flex shrink-0 items-center">
                    <Image
                      unoptimized
                      src="/img/arrow-circle-up-right.svg"
                      alt="Explore"
                      width={20}
                      height={20}
                      // Icon bumps slightly to the right and turns pure white on hover
                      className="brightness-0 invert opacity-40 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </div>
                  {/* Styled with Monospace for the developer aesthetic */}
                  <p className="text-sm font-mono text-slate-400 transition-colors group-hover:text-violet-300">
                    {item}
                  </p>
                </button>
              ))
            ) : (
              /* Upgraded Loading Skeleton to match the dark theme */
              <div className="space-y-3 pt-2">
                <div className="h-12 w-full animate-pulse rounded-xl bg-slate-800/50" />
                <div className="h-12 w-full animate-pulse rounded-xl bg-slate-800/50" />
                <div className="h-12 w-full animate-pulse rounded-xl bg-slate-800/50" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimilarTopics;