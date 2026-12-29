import { useEffect } from "react";
import { HiOutlineClipboard } from "react-icons/hi2";
import toast from "react-hot-toast";
import { usePlayerContext } from "../contexts/PlayerContext";
import { useGetPlayers } from "../hooks/usePlayer";
import { useUpdateSession } from "../hooks/useSession";
import Spinner from "../pages/Spinner";
import { DEFAULT_QUESTION_DURATION } from "../utils/constants";
import { isHosting } from "../utils/session";
import Avatar from "./Avatar";
import Button from "./Button";
import CodeTiles from "./CodeTiles";
import EditName from "./EditName";
import EndSession from "./EndSession";
import Error from "./Error";
import GameHeader from "./GameHeader";
import Kicker from "./Kicker";
import LeaveGame from "./LeaveGame";
import Marquee from "./Marquee";
import QuestionDurationField from "./QuestionDurationField";
import Tag from "./Tag";

export default function WaitingRoom({ game, gameSession }) {
  const { sessionCode, id: sessionId } = gameSession;
  const { currentPlayer, setCurrentPlayer } = usePlayerContext();
  const { players, isLoadingPlayers } = useGetPlayers(sessionId);

  // "Play again" zeroes the saved scores, but not the copy each browser keeps
  // and adds points to. A lobby is always a fresh game, so clear it here.
  useEffect(
    function () {
      if (currentPlayer?.score)
        setCurrentPlayer({ ...currentPlayer, score: 0 });
    },
    [currentPlayer, setCurrentPlayer]
  );

  if (isLoadingPlayers) return <Spinner />;
  if (!players) return <Error message="We couldn't load the contestants." />;

  const isHost = isHosting(sessionId);
  const duration = gameSession.questionDuration || DEFAULT_QUESTION_DURATION;

  return (
    <div className="mx-auto flex w-full max-w-340 flex-1 flex-col gap-8">
      <GameHeader badge="LOBBY">
        {isHost ? (
          <EndSession
            sessionId={sessionId}
            label="End session"
            kicker="Closing the lobby"
            description="Everyone gets sent out and the code stops working. Your show is still saved."
            cancelLabel="Keep it open"
          />
        ) : (
          <LeaveGame
            sessionId={sessionId}
            description="You can come back with the same code while the lobby is open."
          />
        )}
      </GameHeader>
      <div className="flex flex-1 flex-col gap-9 lg:flex-row lg:gap-11">
        <LobbySign game={game} sessionCode={sessionCode} />
        <div className="flex flex-col gap-3.5 lg:w-90 xl:w-115">
          <Contestants
            players={players}
            currentPlayer={currentPlayer}
            sessionId={sessionId}
          />
          <div className="mt-auto flex flex-col gap-3.5 pt-4">
            {isHost ? (
              <>
                <QuestionDurationField
                  sessionId={sessionId}
                  duration={duration}
                />
                <StartShow sessionId={sessionId} />
              </>
            ) : (
              <WaitForHost duration={duration} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function LobbySign({ game, sessionCode }) {
  const { title, gameType, description } = game;
  const { origin, host } = window.location;
  const path = `/game/${sessionCode}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(origin + path);
      toast.success("Link copied!");
    } catch {
      toast.error("Couldn't copy the link. Share the code instead.");
    }
  }

  return (
    <Marquee className="mx-3 flex min-w-0 flex-col gap-5 px-5 pt-7 pb-6 lg:flex-1 lg:px-11 lg:pb-10">
      <div className="mt-2 flex flex-col items-start gap-3">
        <Tag className="uppercase">{gameType}</Tag>
        <h1 className="max-w-full font-display text-headline leading-[1.02] break-words">
          {title}
        </h1>
        <p className="text-lead text-soft">{description}</p>
      </div>
      <div className="mt-2 flex flex-1 flex-col justify-center gap-5 rounded-card bg-backstage p-4 sm:px-7 sm:py-6">
        <Kicker className="sm:text-base">Buzz in with this code</Kicker>
        <CodeTiles code={sessionCode} />
        <div className="flex items-center gap-3">
          <p className="min-w-0 text-base text-muted">
            or share{" "}
            <span className="font-semibold break-words text-cue max-sm:block sm:ml-1 sm:text-md">
              {host}
              <wbr />
              {path}
            </span>
          </p>
          <button
            type="button"
            aria-label="Copy link"
            onClick={handleCopy}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-field bg-stage text-spotlight hover:bg-line"
          >
            <HiOutlineClipboard className="size-5" />
          </button>
        </div>
      </div>
    </Marquee>
  );
}

function Contestants({ players, currentPlayer, sessionId }) {
  const others = players.filter((player) => player.id !== currentPlayer?.id);

  return (
    <section aria-labelledby="contestants" className="flex flex-col gap-3.5">
      <div className="flex items-baseline justify-between font-display text-[1.75rem] leading-tight">
        <h2 id="contestants">Contestants</h2>
        <span aria-live="polite" className="text-spotlight">
          {players.length}
        </span>
      </div>
      {currentPlayer && (
        <EditName
          key={currentPlayer.id}
          player={currentPlayer}
          sessionId={sessionId}
        />
      )}
      {others.length > 0 ? (
        // Big groups go two across, so the start button stays close
        <ul
          className={`grid gap-3.5 ${others.length > 4 ? "sm:grid-cols-2" : ""}`}
        >
          {others.map(({ id, nickname }) => (
            <li
              key={id}
              className="flex min-w-0 items-center gap-3 rounded-row bg-backstage px-4 py-3.5 inset-ring-2 inset-ring-rim"
            >
              <Avatar name={nickname} />
              <span className="truncate text-lg font-extrabold">{nickname}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-row border-2 border-dashed border-rim px-4 py-5 text-center text-label text-muted">
          Nobody else is here yet. Share the code to fill the stage.
        </p>
      )}
    </section>
  );
}

function StartShow({ sessionId }) {
  const { updateSession, isUpdating } = useUpdateSession();

  return (
    <>
      <Button
        variant="buzzer"
        size="xxl"
        className="shadow-buzzer-lg!"
        disabled={isUpdating}
        onClick={() =>
          updateSession({ id: sessionId, updates: { status: "active" } })
        }
      >
        {isUpdating ? "Starting..." : "Start the show"}
      </Button>
      <p className="text-center text-label text-muted">
        You're hosting. Everyone else waits here until you start.
      </p>
    </>
  );
}

function WaitForHost({ duration }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-card bg-stage px-5 py-6 text-center">
      <p className="font-display text-xl text-spotlight">You're in!</p>
      <p className="text-label text-soft">
        Hang tight. The show begins when the host starts it.
      </p>
      <p className="text-label font-extrabold text-cue">
        {duration} seconds per question
      </p>
    </div>
  );
}
