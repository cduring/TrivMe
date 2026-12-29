import Logo from "./Logo";

export default function GameHeader({ badge, left, children }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Logo badge={badge} />
        {left}
      </div>
      {children}
    </header>
  );
}
