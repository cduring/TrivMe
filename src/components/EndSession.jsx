import { useNavigate } from "react-router-dom";
import { useDeleteSession } from "../hooks/useSession";
import Button from "./Button";
import ConfirmAction from "./ConfirmAction";
import Modal from "./Modal";

// The host's way out. Closes the session for everyone.
export default function EndSession({
  sessionId,
  label,
  kicker,
  description,
  cancelLabel,
  ...buttonProps
}) {
  const { deleteSession, isDeleting } = useDeleteSession();
  const navigate = useNavigate();

  return (
    <Modal>
      <Modal.Open opens="end-session">
        <Button variant="danger" disabled={isDeleting} {...buttonProps}>
          {label}
        </Button>
      </Modal.Open>
      <Modal.Window name="end-session">
        <ConfirmAction
          kicker={kicker}
          title={`${label}?`}
          description={description}
          confirmLabel={label}
          cancelLabel={cancelLabel}
          onAction={() =>
            deleteSession(sessionId, { onSuccess: () => navigate("/") })
          }
        />
      </Modal.Window>
    </Modal>
  );
}
