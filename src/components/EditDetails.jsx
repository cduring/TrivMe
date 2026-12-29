import { useForm } from "react-hook-form";
import Button from "./Button";
import CueCard from "./CueCard";
import Kicker from "./Kicker";
import ShowFields from "./ShowFields";

// Goes inside a Modal.Window, which passes in onCloseModal and titleId.
// onSave gets the new details and an onSuccess to call once they're kept.
export default function EditDetails({
  game,
  onSave,
  isSaving = false,
  submitLabel = "Save details",
  onCloseModal,
  titleId,
}) {
  const form = useForm({
    defaultValues: {
      title: game.title,
      description: game.description ?? "",
      category: game.category,
      isPrivate: !!game.isPrivate,
    },
  });

  function onSubmit(details) {
    onSave(details, { onSuccess: onCloseModal });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5 pr-14">
        <Kicker>Editing show</Kicker>
        <h2 id={titleId} className="font-display text-2xl leading-tight">
          Title and details
        </h2>
      </div>
      <CueCard
        as="form"
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4.5 p-5"
      >
        <ShowFields form={form} disabled={isSaving} />
        <div className="flex flex-wrap justify-end gap-2.5 border-t-2 border-cue-rule pt-5">
          <Button variant="cueOutline" onClick={onCloseModal}>
            Cancel
          </Button>
          <Button type="submit" variant="ink" disabled={isSaving}>
            {isSaving ? "Saving..." : submitLabel}
          </Button>
        </div>
      </CueCard>
    </div>
  );
}
