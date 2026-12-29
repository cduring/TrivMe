import { getRank } from "../utils/standings";

const steps = {
  1: { text: "text-spotlight", ring: "inset-ring-spotlight", block: "h-44 bg-spotlight lg:h-65" },
  2: { text: "text-silver", ring: "inset-ring-silver", block: "h-32 bg-silver lg:h-47" },
  3: { text: "text-bronze", ring: "inset-ring-bronze", block: "h-24 bg-bronze lg:h-35" },
};

// Takes the top three, best first. Tied players stand at the same height.
export default function Podium({ players }) {
  const [first, second, third] = players;
  const inStageOrder = [second, first, third].filter(Boolean);

  return (
    <ol className="flex w-full items-end justify-center gap-2 sm:gap-4">
      {inStageOrder.map(({ id, nickname, score }) => {
        const rank = getRank(score, players);
        const { text, ring, block } = steps[rank];

        return (
          <li
            key={id}
            className="flex max-w-50 min-w-0 flex-1 flex-col items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className={`flex size-12 items-center justify-center rounded-full bg-backstage font-display text-xl uppercase inset-ring-3 lg:size-16 lg:text-[1.625rem] ${text} ${ring}`}
            >
              {nickname[0]}
            </span>
            <span className="max-w-full truncate text-base font-extrabold lg:text-xl">
              {nickname}
            </span>
            <div
              className={`flex w-full flex-col items-center gap-1 rounded-t-row pt-3 font-display text-studio lg:pt-4 ${block}`}
            >
              <span className="text-4xl leading-none lg:text-[2.75rem]">{rank}</span>
              <span className="text-sm lg:text-lg">{score} pts</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
