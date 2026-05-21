import Image from "next/image";
import { Toaster, toast } from "react-hot-toast";

export default function Answer({ answer }: { answer: string }) {
  // Function to strip HTML tags from the answer for the clipboard
  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  return (
    <div className="w-full rounded-2xl border border-slate-800/60 bg-slate-900/40 p-5 lg:p-8 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-violet-500/20">
      <div className="flex w-full items-start gap-4">
        
        {/* Desktop Icon: Placed in a subtle glowing violet circle */}
        <div className="hidden lg:flex mt-1 shrink-0 items-center justify-center h-8 w-8 rounded-full bg-violet-500/10 border border-violet-500/20">
          <Image
            unoptimized
            src="/img/Info.svg"
            alt="info"
            width={18}
            height={18}
            className="brightness-0 invert opacity-90"
          />
        </div>

        <div className="w-full">
          {/* Header Row */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/50 mb-5">
            <div className="flex items-center gap-3">
              {/* Mobile Icon */}
              <Image
                unoptimized
                src="/img/Info.svg"
                alt="info"
                width={20}
                height={20}
                className="block lg:hidden brightness-0 invert opacity-80"
              />
              <h3 className="text-xs font-bold tracking-widest uppercase text-violet-400">
                Response Synthesis
              </h3>
            </div>

            {/* Copy Button */}
            {answer && (
              <button
                onClick={() => {
                  const textOnly = stripHtml(answer);
                  navigator.clipboard.writeText(textOnly.trim());
                  // Upgraded Toast to match Dark Mode!
                  toast("Synthesis copied to clipboard", {
                    icon: "📋",
                    style: {
                      borderRadius: '12px',
                      background: '#0f172a', // slate-950
                      color: '#cbd5e1',      // slate-300
                      border: '1px solid #1e293b' // slate-800
                    },
                  });
                }}
                className="group flex items-center justify-center rounded-lg p-2 hover:bg-slate-800 transition-colors"
                title="Copy Answer"
              >
                <Image
                  unoptimized
                  src="/img/copy.svg"
                  alt="copy"
                  width={18}
                  height={18}
                  className="opacity-50 brightness-0 invert group-hover:opacity-100 transition-opacity"
                />
              </button>
            )}
          </div>

          {/* Core Answer Content */}
          <div className="w-full">
            {answer ? (
              <div
                // The magic of Tailwind Typography: Auto-styles Gemini's HTML tags into a dark IDE theme
                className="prose prose-invert prose-slate max-w-none prose-p:leading-relaxed prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800 prose-code:text-violet-300 prose-code:bg-violet-500/10 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-strong:text-slate-200 text-slate-300 text-sm md:text-base font-normal"
                dangerouslySetInnerHTML={{ __html: answer.trim() }}
              />
            ) : (
              /* Upgraded Loading Skeleton: Slate/Violet pulses */
              <div className="flex w-full flex-col gap-3 pt-2">
                <div className="h-4 w-full animate-pulse rounded-md bg-slate-800" />
                <div className="h-4 w-[90%] animate-pulse rounded-md bg-slate-800" />
                <div className="h-4 w-[95%] animate-pulse rounded-md bg-slate-800" />
                <div className="h-4 w-[75%] animate-pulse rounded-md bg-slate-800" />
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Toast Provider placed silently at the bottom */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{ duration: 2000 }}
      />
    </div>
  );
}