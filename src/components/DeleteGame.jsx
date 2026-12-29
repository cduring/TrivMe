import { HiOutlineTrash } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import { useDeleteGame } from "../hooks/useGame";
import Button from "./Button";
import ConfirmAction from "./ConfirmAction";
import Modal from "./Modal";

export default function DeleteGame({ game }) {
  const { deleteGame, isDeletingGame } = useDeleteGame();
  const navigate = useNavigate();

  function handleDelete() {
    deleteGame(game.id, {
      // Replaced, so Back doesn't return to the deleted show
      onSuccess: () => navigate("/#my-shows", { replace: true }),
    });
  }

  return (
    <Modal>
      <Modal.Open opens="delete-game">
        <Button variant="danger" disabled={isDeletingGame}>
          <HiOutlineTrash aria-hidden="true" className="size-4.5" />
          {isDeletingGame ? "Deleting..." : "Delete show"}
        </Button>
      </Modal.Open>
      <Modal.Window name="delete-game">
        <ConfirmAction
          kicker="Delete this show?"
          title={game.title}
          description="This deletes the show and all its questions for good. Any game in progress will end."
          confirmLabel="Delete show"
          cancelLabel="Keep it"
          onAction={handleDelete}
        />
      </Modal.Window>
    </Modal>
  );
}
