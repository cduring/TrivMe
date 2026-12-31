import Avatar from "./Avatar";
import Button from "./Button";
import GameHeader from "./GameHeader";
import Marquee from "./Marquee";
import Tag from "./Tag";

const NUMBER_WORDS = [
  "No", "One", "Two", "Three", "Four", "Five",
  "Six", "Seven", "Eight", "Nine", "Ten",
];

// Between the lobby and the first question
export default function TriviaReady({
  title,
  players,
  isHost,
  isStarting,
  onStart,
  leaveButton,
}) {
  const count = NUMBER_WORDS[players.length] ?? players.length;
  const headcount =
    players.length === 1
      ? "One contestant is in the studio."
      : `${count} contestants are in the studio.`;

  return (
    <>
      <GameHeader>
        <p className="min-w-0 text-lg font-extrabold break-words text-muted max-sm:order-last">
          {title}
        </p>
        {leaveButton}
      </GameHeader>
      <div className="flex flex-1 items-center justify-center px-3 py-8">
        <Marquee
          bulbs={20}
          className="flex w-full max-w-215 flex-col items-center gap-5.5 px-6 pt-8 pb-10 text-center md:px-14 md:pb-14"
        >
          <Tag tone="live" className="mt-5 rounded-md! px-3! py-1.5! text-sm!">
            STANDING BY
          </Tag>
          <h1 className="font-display text-shout leading-none">
            Places, everyone.
          </h1>
          <p className="max-w-140 text-xl leading-normal text-soft">
            {headcount}{" "}
            {isHost
              ? "Roll the first question when you're ready."
              : "The first question is coming up."}
          </p>
          {/* On phones the button comes first, so a full studio can't push it away */}
          <ul className="flex flex-wrap justify-center gap-2.5 max-sm:order-last">
            {players.map(({ id, nickname }) => (
              <li
                key={id}
                className="flex h-11 max-w-full items-center gap-2.5 rounded-full bg-backstage pr-4.5 pl-1.5 text-base font-extrabold"
              >
                <Avatar name={nickname} tone="gold" size="sm" />
                <span className="truncate">{nickname}</span>
              </li>
            ))}
          </ul>
          {isHost && (
            <Button
              variant="buzzer"
              size="xxl"
              className="mt-2.5 shadow-buzzer-lg!"
              disabled={isStarting}
              onClick={onStart}
            >
              Roll question 1
            </Button>
          )}
        </Marquee>
      </div>
    </>
  );
}
