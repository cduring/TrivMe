import BulbRow from "./BulbRow";
import Button from "./Button";
import Kicker from "./Kicker";

export default function ConfirmAction({
  kicker = "Are you sure?",
  title,
  description,
  confirmLabel = "Yes",
  cancelLabel = "Not now",
  onAction,
  onCloseModal,
  titleId,
  disabled,
}) {
  return (
    <div className="flex flex-col items-center gap-4.5 text-center">
      <BulbRow count={9} className="mt-1.5 mb-2 justify-center gap-3.5" />
      <Kicker>{kicker}</Kicker>
      <h2
        id={titleId}
        className="text-2xl leading-tight font-extrabold break-words md:text-[2rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-120 text-md text-soft">{description}</p>
      )}
      <div className="mt-2.5 flex flex-col-reverse gap-3 self-stretch sm:flex-row">
        <Button
          variant="outline"
          size="lg"
          className="sm:flex-1"
          onClick={onCloseModal}
        >
          {cancelLabel}
        </Button>
        <Button
          variant="buzzer"
          size="lg"
          className="sm:flex-[1.4]"
          disabled={disabled}
          onClick={() => {
            onAction();
            onCloseModal();
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
}
