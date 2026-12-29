const tones = {
  live: "rounded-badge bg-buzzer px-2 py-1 font-display text-xs text-white",
  gold: "rounded-full bg-spotlight px-2.5 py-1.5 font-display text-tiny text-studio",
  sign: "rounded-full bg-backstage px-3 py-1.5 font-display text-xs tracking-sign text-spotlight",
  quiet: "rounded-full bg-backstage px-3 py-1.5 text-sm font-semibold text-soft",
  correct:
    "rounded-full bg-correct-edge px-2.5 py-1.5 font-display text-tiny text-studio",
  missed: "rounded-full bg-rim px-2.5 py-1.5 font-display text-tiny text-soft",
};

export default function Tag({ tone = "sign", className = "", children }) {
  return (
    <span className={`shrink-0 leading-none ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
