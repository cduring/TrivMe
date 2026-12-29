import Kicker from "./Kicker";
import Marquee from "./Marquee";

// The framed top of a show's page. `footer` sits under the description and the
// buttons are passed as children.
export default function ShowBanner({
  kicker,
  title,
  description,
  footer,
  isRevealing = false,
  children,
}) {
  return (
    <Marquee
      frame="slim"
      bulbs={0}
      className="mx-2.5 flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8"
    >
      <div
        className={`flex min-w-0 flex-1 flex-col gap-3 ${
          isRevealing ? "animate-lights-up motion-reduce:animate-none" : ""
        }`}
      >
        <Kicker>{kicker}</Kicker>
        <h1 className="font-display text-title leading-[1.05] break-words">
          {title}
        </h1>
        <p className="text-lg break-words text-soft">{description}</p>
        {footer}
      </div>
      {children}
    </Marquee>
  );
}
