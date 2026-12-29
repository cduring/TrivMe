import Kicker from "./Kicker";
import Marquee from "./Marquee";

// One message and what to do next: login gates, errors, already logged in
export default function NoticePanel({ kicker, title, children, actions }) {
  return (
    <div className="flex w-full flex-1 items-center justify-center px-3 py-10">
      <Marquee
        bulbs={14}
        className="flex w-full max-w-2xl flex-col items-center gap-5 px-6 pt-7 pb-10 text-center md:px-12"
      >
        <Kicker className="mt-3">{kicker}</Kicker>
        <h1 className="font-display text-section leading-none text-balance">{title}</h1>
        {children && <p className="max-w-md text-md text-soft">{children}</p>}
        <div className="mt-2 flex flex-wrap justify-center gap-3">{actions}</div>
      </Marquee>
    </div>
  );
}
