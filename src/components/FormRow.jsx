export default function FormRow({ label, error, children }) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <label className="flex flex-col gap-2 text-sm font-extrabold">
        {label}
        {children}
      </label>
      {error && (
        <span role="alert" className="text-sm font-semibold text-buzzer-dark">
          {error}
        </span>
      )}
    </div>
  );
}
