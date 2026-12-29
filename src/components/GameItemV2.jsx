import Button from "./Button";
import Modal from "./Modal";
import ConfirmStart from "./ConfirmStart";
import { useStartGame } from "../hooks/useStartGame";
import { useAuth } from "../contexts/AuthContext";

export default function GameItemV2({ game }) {
  const { startGame, isStartingGame } = useStartGame();
  const { user, isAuthenticated } = useAuth();

  const { id: gameId, title, category, description, ownerId } = game;
  const isOwned = isAuthenticated && ownerId === user?.id;

  return (
    <Modal>
      <article className="flex min-h-60 flex-col gap-3 rounded-tile bg-board p-7 shadow-tile">
        <p className="font-display text-sm tracking-sign text-spotlight uppercase">
          {category}
        </p>
        <h3 className="line-clamp-2 text-2xl leading-tight font-extrabold break-words text-white">
          {title}
        </h3>
        <p className="line-clamp-3 text-base text-tile-text">
          {description || "No description provided."}
        </p>
        <div className="mt-auto flex gap-2.5 pt-1">
          <Modal.Open opens={`start-game-${gameId}`}>
            <Button variant="play" size="sm" aria-label={`Play ${title}`}>
              Play
            </Button>
          </Modal.Open>
          {isOwned && (
            <Button
              variant="tile"
              size="sm"
              to={`/create/${gameId}`}
              aria-label={`Edit ${title}`}
            >
              Edit
            </Button>
          )}
        </div>
      </article>

      <Modal.Window name={`start-game-${gameId}`}>
        <ConfirmStart
          title={title}
          isStarting={isStartingGame}
          onStart={() => startGame(gameId)}
        />
      </Modal.Window>
    </Modal>
  );
}
