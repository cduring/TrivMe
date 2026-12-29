import { HiOutlineClipboard } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { usePlayerContext } from "../contexts/PlayerContext";
import { useDeletePlayer, useGetPlayers } from "../hooks/usePlayer";
import { useDeleteSession, useUpdateSession } from "../hooks/useSession";
import Spinner from "../pages/Spinner";
import { isHosting } from "../utils/session";
import Avatar from "./Avatar";
import Button from "./Button";
import CodeTiles from "./CodeTiles";
import ConfirmAction from "./ConfirmAction";
import EditName from "./EditName";
import Error from "./Error";
import GameHeader from "./GameHeader";
import Kicker from "./Kicker";
import Marquee from "./Marquee";
import Modal from "./Modal";
import Tag from "./Tag";

export default function WaitingRoom({ game, gameSession }) {
  const { sessionCode, id: sessionId } = gameSession;
  const { currentPlayer } = usePlayerContext();
  const { players, isLoadingPlayers } = useGetPlayers(sessionId);

  if (isLoadingPlayers) return <Spinner />;
  if (!players) return <Error message="We couldn't load the contestants." />;

  const isHost = isHosting(sessionId);

  return (
    <div className="mx-auto flex w-full max-w-340 flex-1 flex-col gap-8">
      <GameHeader badge="LOBBY">
        {isHost ? (
          <EndSession sessionId={sessionId} />
        ) : (
          <LeaveGame player={currentPlayer} sessionId={sessionId} />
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
            {isHost ? <StartShow sessionId={sessionId} /> : <WaitForHost />}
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

function WaitForHost() {
  return (
    <div className="flex flex-col gap-1.5 rounded-card bg-stage px-5 py-6 text-center">
      <p className="font-display text-xl text-spotlight">You're in!</p>
      <p className="text-label text-soft">
        Hang tight. The show begins when the host starts it.
      </p>
    </div>
  );
}

function EndSession({ sessionId }) {
  const { deleteSession, isDeleting } = useDeleteSession();
  const navigate = useNavigate();

  return (
    <Modal>
      <Modal.Open opens="end-session">
        <Button variant="danger" disabled={isDeleting}>
          End session
        </Button>
      </Modal.Open>
      <Modal.Window name="end-session">
        <ConfirmAction
          kicker="Closing the lobby"
          title="End this session?"
          description="Everyone gets sent out and the code stops working. Your show is still saved."
          confirmLabel="End session"
          cancelLabel="Keep it open"
          onAction={() =>
            deleteSession(sessionId, { onSuccess: () => navigate("/") })
          }
        />
      </Modal.Window>
    </Modal>
  );
}

function LeaveGame({ player, sessionId }) {
  const { deletePlayer } = useDeletePlayer(sessionId);
  const navigate = useNavigate();

  // Leave the page first. While it's open, a missing player is joined again.
  function handleLeave() {
    navigate("/");
    if (player) deletePlayer(player.id);
  }

  return (
    <Modal>
      <Modal.Open opens="leave-game">
        <Button variant="danger">Leave game</Button>
      </Modal.Open>
      <Modal.Window name="leave-game">
        <ConfirmAction
          kicker="Leaving so soon?"
          title="Leave this game?"
          description="You can come back with the same code while the lobby is open."
          confirmLabel="Leave game"
          cancelLabel="Stay"
          onAction={handleLeave}
        />
      </Modal.Window>
    </Modal>
  );
}
