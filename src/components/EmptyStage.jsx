// Dashed panel for places with nothing in them yet
export default function EmptyStage({ title, children, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5 rounded-card border-2 border-dashed border-rim p-6 md:p-10">
      <div className="flex flex-col gap-1.5">
        {title}
        <p className="text-md text-muted">{children}</p>
      </div>
      {action}
    </div>
  );
}
