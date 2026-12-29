import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import CueCard from "../components/CueCard";
import ShowFields from "../components/ShowFields";
import { useAuth } from "../contexts/AuthContext";
import { useCreateGame } from "../hooks/useGame";
import { CATEGORIES } from "../utils/constants";

function Create() {
  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
      category: CATEGORIES[0],
      isPrivate: false,
    },
  });
  const { isCreating, createGame } = useCreateGame();
  const { user } = useAuth();
  const navigate = useNavigate();

  function onSubmit(data) {
    createGame(
      { ...data, ownerId: user.id, gameType: "Trivia" },
      { onSuccess: ({ id }) => navigate(`/create/${id}`) }
    );
  }

  return (
    <CueCard
      as="form"
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex max-w-3xl flex-col gap-5.5 p-5 md:p-7"
    >
      <ShowFields form={form} disabled={isCreating} />
      <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-cue-rule pt-5">
        <p className="text-label text-cue-muted">
          Next, you'll write the questions.
        </p>
        <Button type="submit" variant="buzzer" size="lg" disabled={isCreating}>
          {isCreating ? "Creating..." : "Create show"}
        </Button>
      </div>
    </CueCard>
  );
}

export default Create;
