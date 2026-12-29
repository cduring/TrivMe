import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import ConfirmStart from "../components/ConfirmStart";
import DeleteGame from "../components/DeleteGame";
import EditDetails from "../components/EditDetails";
import Error from "../components/Error";
import Modal from "../components/Modal";
import NewQuestions from "../components/NewQuestions";
import NoticePanel from "../components/NoticePanel";
import QuestionList from "../components/QuestionList";
import ShowSummary from "../components/ShowSummary";
import { useAuth } from "../contexts/AuthContext";
import { useGetGame, useUpdateGame } from "../hooks/useGame";
import { useGetQuestions } from "../hooks/useQuestions";
import { useStartGame } from "../hooks/useStartGame";
import Spinner from "./Spinner";

export default function QuestionBuilder() {
  const { gameId } = useParams();
  const { user, isAuthenticated, isLoading: isLoadingUser } = useAuth();
  const { game, isLoadingGame } = useGetGame(gameId);
  const { questions, isLoadingQuestions } = useGetQuestions(gameId);

  if (isLoadingUser) return <Spinner />;

  if (!isAuthenticated)
    return (
      <NoticePanel
        kicker="Pre-production"
        title="Log in to edit this show."
        actions={
          <Button size="lg" to="/login">
            Log in
          </Button>
        }
      />
    );

  if (isLoadingGame || isLoadingQuestions) return <Spinner />;
  if (!game || !questions) return <Error />;

  return (
    <div className="mx-auto flex w-full max-w-230 flex-col gap-9">
      <Link
        to="/#my-shows"
        className="self-start py-2 text-label font-semibold text-spotlight hover:text-spotlight-soft"
      >
        ← Back to my shows
      </Link>
      <ShowHeader
        game={game}
        questions={questions}
        isOwner={game.ownerId === user.id}
      />
      <QuestionList questions={questions} />
      <NewQuestions
        gameId={gameId}
        userId={user.id}
        firstNumber={questions.length + 1}
      />
    </div>
  );
}

function ShowHeader({ game, questions, isOwner }) {
  const { startGame, isStartingGame } = useStartGame();
  const { updateGame, isUpdatingGame } = useUpdateGame();
  const { id, title } = game;

  return (
    <ShowSummary kicker="Editing show" show={game} questions={questions}>
      <Modal>
        <div className="flex flex-col gap-3.5">
          <Modal.Open opens="start-game">
            <Button
              variant="buzzer"
              size="xl"
              disabled={questions.length === 0 || isStartingGame}
            >
              Play now
            </Button>
          </Modal.Open>
          {isOwner && (
            <>
              <Modal.Open opens="edit-details">
                <Button variant="outline">Edit title and details</Button>
              </Modal.Open>
              <DeleteGame game={game} />
            </>
          )}
        </div>
        <Modal.Window name="start-game">
          <ConfirmStart
            title={title}
            isStarting={isStartingGame}
            onStart={() => startGame(id)}
          />
        </Modal.Window>
        <Modal.Window name="edit-details">
          <EditDetails
            game={game}
            isSaving={isUpdatingGame}
            onSave={(details, options) => updateGame({ id, details }, options)}
          />
        </Modal.Window>
      </Modal>
    </ShowSummary>
  );
}
