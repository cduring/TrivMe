// The ruled line on a cue card where the host writes what the show is about
export default function TopicField({ id, className = "text-lg", onChange, ...props }) {
  return (
    <>
      <label
        htmlFor={id}
        className="font-display text-tiny tracking-sign text-cue-label"
      >
        HOST'S CUE CARD
      </label>
      <textarea
        id={id}
        required
        onChange={(e) => onChange(e.target.value)}
        placeholder="A quiz on the fifth Harry Potter book, focused on the Department of Mysteries"
        className={`w-full resize-none border-b-2 border-dashed border-cue-edge bg-transparent leading-snug outline-none placeholder:text-cue-placeholder focus:border-ink ${className}`}
        {...props}
      />
    </>
  );
}
