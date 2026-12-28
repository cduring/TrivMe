import { HiChevronDown } from "react-icons/hi2";

const field =
  "w-full min-w-0 rounded-field border-2 border-ink bg-white text-ink font-normal placeholder:text-cue-placeholder disabled:opacity-60";

const selectTones = {
  cue: `${field} h-12 pr-10 pl-3.5 text-base`,
  stage: "h-12 w-full rounded-full bg-stage pr-11 pl-5 text-base text-cue",
};

export function Input({ className = "", ...props }) {
  return (
    <input className={`${field} h-12 px-3.5 text-md ${className}`} {...props} />
  );
}

export function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`${field} resize-y px-3.5 py-3 text-lg leading-snug ${className}`}
      {...props}
    />
  );
}

export function Select({ tone = "cue", className = "", ...props }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <select
        className={`cursor-pointer appearance-none ${selectTones[tone]}`}
        {...props}
      />
      <HiChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2"
      />
    </span>
  );
}
