import Image from "next/image";
import { FC } from "react";
import TypeAnimation from "./TypeAnimation";

type TInputAreaProps = {
  promptValue: string;
  setPromptValue: React.Dispatch<React.SetStateAction<string>>;
  handleDisplayResult: () => void;
  disabled?: boolean;
  reset?: () => void;
};

const InputArea: FC<TInputAreaProps> = ({
  promptValue,
  setPromptValue,
  handleDisplayResult,
  disabled,
  reset,
}) => {
  return (
    <form
      // Upgraded to a sleek dark-mode glass container with focus states
      className="mx-auto flex h-[66px] w-full items-center justify-between rounded-2xl border border-slate-800/60 bg-slate-900/50 px-3 shadow-2xl backdrop-blur-md transition-all duration-300 focus-within:border-violet-500/50 focus-within:ring-1 focus-within:ring-violet-500/50 hover:border-slate-700"
      onSubmit={(e) => {
        e.preventDefault();
        if (reset) reset();
        handleDisplayResult();
      }}
    >
      <input
        type="text"
        placeholder="Ask an engineering question..."
        // Styled text, placeholder, and added a custom violet cursor (caret)
        className="my-1 w-full bg-transparent pl-4 font-sans text-base text-slate-200 placeholder:text-slate-500 outline-none focus-visible:ring-0 sm:text-lg caret-violet-500"
        disabled={disabled}
        value={promptValue}
        required
        onChange={(e) => setPromptValue(e.target.value)}
      />
      
      <button
        disabled={disabled}
        type="submit"
        // Upgraded action button: Vibrant violet with hover glows
        className="group relative flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl bg-violet-600 transition-all duration-300 hover:bg-violet-500 hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] disabled:pointer-events-none disabled:bg-slate-800 disabled:opacity-70"
      >
        {disabled && (
          <div className="absolute inset-0 flex items-center justify-center">
            <TypeAnimation />
          </div>
        )}

        <Image
          unoptimized
          src={"/img/arrow-narrow-right.svg"}
          alt="search"
          width={22}
          height={22}
          // Inverts the black arrow to white and animates it slightly to the right on hover
          className={`brightness-0 invert transition-transform group-hover:translate-x-0.5 ${
            disabled ? "invisible" : ""
          }`}
        />
      </button>
    </form>
  );
};

export default InputArea;