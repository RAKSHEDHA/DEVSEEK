const TypeAnimation = () => {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {/* Using Tailwind's arbitrary values for a smooth, staggered pulse effect.
        The violet-400 color perfectly contrasts against the disabled slate-800 button.
      */}
      <div className="h-2 w-2 animate-[pulse_1.5s_ease-in-out_infinite] rounded-full bg-violet-400"></div>
      <div className="h-2 w-2 animate-[pulse_1.5s_ease-in-out_0.2s_infinite] rounded-full bg-violet-400"></div>
      <div className="h-2 w-2 animate-[pulse_1.5s_ease-in-out_0.4s_infinite] rounded-full bg-violet-400"></div>
    </div>
  );
};

export default TypeAnimation;