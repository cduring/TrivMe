import ConfirmAction from "./ConfirmAction";

// Goes inside a Modal.Window, which passes in the rest of the props
export default function ConfirmStart({ title, isStarting, onStart, ...modalProps }) {
  return (
    <ConfirmAction
      kicker="Ready to play?"
      title={title}
      description="Starting opens a lobby with a code you can share. Nobody plays until you start the show."
      confirmLabel="Open the lobby"
      disabled={isStarting}
      onAction={onStart}
      {...modalProps}
    />
  );
}
