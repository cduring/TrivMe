import { useNavigate } from "react-router-dom";
import { usePlayerContext } from "../contexts/PlayerContext";
import { useDeletePlayer } from "../hooks/usePlayer";
import Button from "./Button";
import ConfirmAction from "./ConfirmAction";
import Modal from "./Modal";

// A player's way out. Everyone else keeps playing.
export default function LeaveGame({ sessionId, description, ...buttonProps }) {
  const { currentPlayer } = usePlayerContext();
  const { deletePlayer } = useDeletePlayer(sessionId);
  const navigate = useNavigate();

  // Leave the page first. While it's open, a missing player is joined again.
  function handleLeave() {
    navigate("/");
    if (currentPlayer) deletePlayer(currentPlayer.id);
  }

  return (
    <Modal>
      <Modal.Open opens="leave-game">
        <Button variant="danger" {...buttonProps}>
          Leave game
        </Button>
      </Modal.Open>
      <Modal.Window name="leave-game">
        <ConfirmAction
          kicker="Leaving so soon?"
          title="Leave this game?"
          description={description}
          confirmLabel="Leave game"
          cancelLabel="Stay"
          onAction={handleLeave}
        />
      </Modal.Window>
    </Modal>
  );
}
