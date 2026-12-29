import { Link, useParams } from "react-router-dom";
import Button from "../components/Button";
import ConfirmStart from "../components/ConfirmStart";
import DeleteGame from "../components/DeleteGame";
import EditDetails from "../components/EditDetails";
import Error from "../components/Error";
import Kicker from "../components/Kicker";
import Marquee from "../components/Marquee";
import Modal from "../components/Modal";
import NewQuestions from "../components/NewQuestions";
import NoticePanel from "../components/NoticePanel";
import QuestionList from "../components/QuestionList";
import Tag from "../components/Tag";
import { useAuth } from "../contexts/AuthContext";
import { useGetGame } from "../hooks/useGame";
import { useGetQuestions } from "../hooks/useQuestions";
import { useStartGame } from "../hooks/useStartGame";
import { countLabel } from "../utils/questions";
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
  const { id, title, description, gameType, isPrivate } = game;
  const totalPoints = questions.reduce((sum, { points }) => sum + points, 0);

  return (
    <Marquee
      frame="slim"
      bulbs={0}
      className="mx-2.5 flex flex-col gap-6 p-6 md:flex-row md:items-center md:p-8"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Kicker>Editing show</Kicker>
        <h1 className="font-display text-title leading-[1.05] break-words">
          {title}
        </h1>
        <p className="text-lg text-soft">{description}</p>
        <div className="mt-1 flex flex-wrap gap-2">
          <Tag className="uppercase">{gameType}</Tag>
          <Tag tone="quiet">{isPrivate ? "Private" : "Public"}</Tag>
          <Tag tone="quiet">
            {countLabel(questions.length)} · {totalPoints} points
          </Tag>
        </div>
      </div>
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
          <EditDetails game={game} />
        </Modal.Window>
      </Modal>
    </Marquee>
  );
}
