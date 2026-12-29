import Button from "./Button";
import ConfirmAction from "./ConfirmAction";
import Modal from "./Modal";

// Lets the host stop between questions. The session stays open.
export default function EndGameEarly({ onEndGame, ...buttonProps }) {
  return (
    <Modal>
      <Modal.Open opens="end-game-early">
        <Button variant="danger" {...buttonProps}>
          End game early
        </Button>
      </Modal.Open>
      <Modal.Window name="end-game-early">
        <ConfirmAction
          title="End the game early?"
          description="Everyone goes straight to the final standings. The session stays open, so you can play again."
          confirmLabel="End game early"
          cancelLabel="Keep playing"
          onAction={onEndGame}
        />
      </Modal.Window>
    </Modal>
  );
}
