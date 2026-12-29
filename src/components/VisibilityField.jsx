import { useId } from "react";

const options = [
  { isPrivate: false, label: "Public, anyone can host it" },
  { isPrivate: true, label: "Private, only you can host it" },
];

export default function VisibilityField({ isPrivate, onChange, disabled }) {
  const name = useId();

  return (
    <fieldset disabled={disabled} className="disabled:opacity-60">
      <legend className="mb-2 text-sm font-extrabold">Who can host it</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label
            key={option.label}
            className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border-2 border-ink px-4.5 text-label font-semibold outline-offset-2 outline-ink has-checked:bg-ink has-checked:text-cue has-focus-visible:outline-3"
          >
            <input
              type="radio"
              name={name}
              checked={isPrivate === option.isPrivate}
              onChange={() => onChange(option.isPrivate)}
              className="size-4.5 accent-spotlight outline-none"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
