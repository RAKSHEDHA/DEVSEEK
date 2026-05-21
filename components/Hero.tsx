import Image from "next/image";
import { FC } from "react";
import InputArea from "./InputArea";

type THeroProps = {
  promptValue: string;
  setPromptValue: React.Dispatch<React.SetStateAction<string>>;
  handleDisplayResult: () => void;
};

// =========================================================================
// DEVSEEK SUGGESTIONS (REBRANDED FOR ENGINEERS)
// We swapped general knowledge for deep technical engineering scenarios.
// =========================================================================
const DEVELOPER_PROMPTS = [
  {
    id: 1,
    title: "Implement custom re-ranker",
    subtitle: "in LlamaIndex using BGE embeddings",
    query: "How do I implement a custom re-ranker in LlamaIndex using BGE embeddings?",
    icon: "/img/code-icon.svg", // Rebrand your SVG assets to terminal/code icons
  },
  {
    id: 2,
    title: "Docker caching optimization",
    subtitle: "for multi-stage FastAPI builds",
    query: "What are the best practices for optimizing Docker layer caching in multi-stage Python FastAPI builds?",
    icon: "/img/docker-icon.svg",
  },
  {
    id: 3,
    title: "Next.js streaming timeout",
    subtitle: "debug Vercel Edge function execution",
    query: "How do I fix Vercel Edge function execution timeouts when streaming responses in Next.js App Router?",
    icon: "/img/server-icon.svg",
  },
];

const Hero: FC<THeroProps> = ({
  promptValue,
  setPromptValue,
  handleDisplayResult,
}) => {
  const handleClickSuggestion = (value: string) => {
    setPromptValue(value);
    // Optional: Auto-submit on click?
  };

  return (
    <div className="flex flex-col items-center justify-center pt-10 pb-20">
      
      {/* Premium Dark Mode Badge (Twin-Engine callout) */}
      <a
        className="mb-8 inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all hover:bg-violet-500/20"
        href="https://ai.google.dev/"
        target="_blank"
      >
        <span className="text-center text-xs font-mono font-medium tracking-wide flex items-center gap-1.5 text-violet-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Powered by
          <strong className="font-semibold text-white">Google Gemini 1.5 Flash</strong> 
          and
          <strong className="font-semibold text-white">Exa AI</strong>
        </span>
      </a>

      {/* Rebranded Headline with subtle premium gradient */}
      <h2 className="bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-300 pb-10 pt-2 text-center text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tighter leading-tight max-w-4xl">
        Engineering Intelligence Engine
      </h2>

      {/* Input Section (sized for dark mode context) */}
      <div className="w-full max-w-[708px] pb-10 px-4 sm:px-0">
        <InputArea
          promptValue={promptValue}
          setPromptValue={setPromptValue}
          handleDisplayResult={handleDisplayResult}
        />
      </div>

      {/* Technical Advanced Prompts Grid (Rebranded Skin) */}
      <div className="w-full max-w-4xl px-4 sm:px-0 grid grid-cols-1 md:grid-cols-3 gap-4 pb-12">
        {DEVELOPER_PROMPTS.map((prompt) => (
          <div
            key={prompt.id}
            onClick={() => handleClickSuggestion(prompt.query)}
            className="flex flex-col text-left p-5 cursor-pointer rounded-2xl border border-slate-800/60 bg-slate-900/40 hover:bg-slate-800 hover:border-violet-500/30 transition-all duration-300 backdrop-blur-sm group shadow-sm hover:shadow-xl hover:shadow-violet-500/5 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3 mb-2.5 pb-2.5 border-b border-slate-800/50">
              {/* Optional Icon (Reference assets or remove this block) */}
              {/* <Image
                unoptimized
                src={prompt.icon}
                alt={prompt.title}
                width={16}
                height={16}
                className="brightness-0 invert opacity-60 group-hover:opacity-100 transition-opacity"
              /> */}
              <h3 className="text-sm font-semibold tracking-tight text-slate-200 group-hover:text-violet-400 transition-colors">
                {prompt.title}
              </h3>
            </div>
            
            {/* Monospace Subtitle signals technical intent */}
            <p className="text-xs text-slate-500 font-mono leading-relaxed mt-1">
              {prompt.subtitle}
            </p>
          </div>
        ))}
      </div>

      {/* GitHub Link Section (Dark Mode Refinement) */}
      <p className="text-center text-sm font-light leading-relaxed text-slate-500">
        DevSeek is an open source engine.{" "}
        <a
          href="https://github.com/RAKSHEDHA/DEVSEEK"
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 font-medium underline decoration-slate-700 hover:text-violet-400 hover:decoration-violet-500 transition-colors"
        >
          Star the prototype on GitHub.
        </a>
      </p>
    </div>
  );
};

export default Hero;