import { usePlayerContext } from "../contexts/PlayerContext";
import { useGetAnswers } from "../hooks/useAnswers";
import { useGetPlayers } from "../hooks/usePlayer";
import { useGetQuestions } from "../hooks/useQuestions";
import useResetSession from "../hooks/useResetSession";
import Spinner from "../pages/Spinner";
import { isHosting } from "../utils/session";
import { getRank } from "../utils/standings";
import Button from "./Button";
import EndSession from "./EndSession";
import Error from "./Error";
import GameHeader from "./GameHeader";
import Kicker from "./Kicker";
import LeaveGame from "./LeaveGame";
import Marquee from "./Marquee";
import PlayerName from "./PlayerName";
import Podium from "./Podium";

const PODIUM_SIZE = 3;

export default function TriviaGameEnd({ game, session }) {
  const { id: sessionId } = session;
  const { currentPlayer } = usePlayerContext();
  const { players, isLoadingPlayers } = useGetPlayers(sessionId);
  const { answers } = useGetAnswers(sessionId);
  const { questions } = useGetQuestions(game.id);

  if (isLoadingPlayers) return <Spinner />;
  if (!players) return <Error message="We couldn't load the standings." />;

  const sortedPlayers = [...players].sort(
    (a, b) => b.score - a.score || a.nickname.localeCompare(b.nickname)
  );

  // The session keeps its last question, so a game ended early only counts
  // the questions that were played
  const lastPlayedIndex =
    questions?.findIndex(({ id }) => id === session.currentQuestionId) ?? -1;
  const playedCount =
    lastPlayedIndex === -1 ? questions?.length : lastPlayedIndex + 1;

  return (
    <div className="mx-auto flex w-full max-w-340 flex-1 flex-col gap-8">
      <GameHeader>
        <p className="min-w-0 text-lg font-extrabold break-words text-muted">
          {game.title} · game over
        </p>
      </GameHeader>
      <div className="flex flex-1 flex-col gap-9 lg:flex-row lg:gap-11">
        <WinnerSign players={sortedPlayers} />
        <div className="flex flex-col gap-3 lg:w-90 xl:w-110">
          <Standings
            players={sortedPlayers}
            currentPlayer={currentPlayer}
            answers={answers}
            questionCount={playedCount}
          />
          <div className="mt-auto flex flex-col gap-3 pt-4">
            {isHosting(sessionId) ? (
              <HostControls sessionId={sessionId} />
            ) : (
              <PlayerControls sessionId={sessionId} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WinnerSign({ players }) {
  const topScore = players[0]?.score ?? 0;
  const winners = players.filter(({ score }) => score === topScore);
  const names = winners.map(({ nickname }) => nickname);

  let kicker = "Game over. The winner is";
  let headline = names[0];
  if (topScore === 0) {
    kicker = "Game over";
    headline = "Nobody scored!";
  } else if (winners.length > 1) {
    kicker = "Game over. It's a tie";
    headline =
      winners.length === 2 ? names.join(" & ") : `${winners.length}-way tie!`;
  }

  // A bigger tie wouldn't fit, and leaving a winner off would be unfair
  const hasPodium = topScore > 0 && winners.length <= PODIUM_SIZE;

  return (
    <Marquee
      className={`mx-3 flex min-w-0 flex-col items-center overflow-hidden px-4 pt-7 text-center sm:px-10 lg:flex-1 ${
        hasPodium ? "" : "pb-10"
      }`}
    >
      <div className={`w-full pt-7 ${hasPodium ? "" : "my-auto"}`}>
        <Kicker className="mb-1 sm:text-xl">{kicker}</Kicker>
        <h1
          className={`font-display leading-none break-words text-spotlight ${
            headline.length > 10 ? "text-section md:text-headline" : "text-shout"
          }`}
        >
          {headline}
        </h1>
        {!hasPodium && topScore > 0 && (
          <p className="mt-5 text-lead text-balance break-words text-soft">
            {names.join(", ")} all finished on {topScore} points.
          </p>
        )}
      </div>
      {hasPodium && (
        <div className="mt-auto w-full pt-9">
          <Podium players={players.slice(0, PODIUM_SIZE)} />
        </div>
      )}
    </Marquee>
  );
}

function Standings({ players, currentPlayer, answers, questionCount }) {
  function countRight(playerId) {
    return answers.filter(
      (answer) => answer.playerId === playerId && answer.isCorrect
    ).length;
  }

  return (
    <section aria-labelledby="standings" className="flex flex-col gap-3">
      <h2 id="standings" className="mb-1 font-display text-[1.625rem] leading-tight">
        Standings
      </h2>
      {/* On wide screens long lists scroll, so the buttons stay in view */}
      <ol className="flex flex-col gap-3 lg:max-h-[max(10rem,calc(100dvh-20rem))] lg:overflow-y-auto">
        {players.map(({ id, nickname, score }) => {
          const rank = getRank(score, players);
          const isYou = id === currentPlayer?.id;

          return (
            <li
              key={id}
              className={`flex shrink-0 items-center gap-3 rounded-row px-4 py-3.5 sm:gap-4 sm:px-4.5 ${
                rank === 1 && score > 0 ? "bg-board" : "bg-stage"
              } ${isYou ? "inset-ring-2 inset-ring-spotlight" : ""}`}
            >
              <span className="w-7 shrink-0 font-display text-xl text-spotlight">
                {rank}
              </span>
              <PlayerName name={nickname} isYou={isYou} />
              {answers && questionCount > 0 && (
                <span
                  aria-label={`${countRight(id)} of ${questionCount} right`}
                  className="text-sm text-muted"
                >
                  {countRight(id)}/{questionCount}
                </span>
              )}
              <span className="min-w-18 text-right font-display text-xl sm:min-w-24">
                {score} <span className="text-tiny text-muted">pts</span>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function HostControls({ sessionId }) {
  const { resetSession, isResetting } = useResetSession(sessionId);

  return (
    <div className="flex gap-3">
      <Button
        variant="buzzer"
        size="xl"
        className="flex-1 px-4! text-lg!"
        disabled={isResetting}
        onClick={resetSession}
      >
        {isResetting ? "Resetting..." : "Play again"}
      </Button>
      <EndSession
        sessionId={sessionId}
        label="End game"
        kicker="That's a wrap"
        description="Everyone gets sent out and these standings are gone. Your show is still saved."
        cancelLabel="Not yet"
        size="xl"
        className="flex-1 px-4! text-md!"
      />
    </div>
  );
}

function PlayerControls({ sessionId }) {
  return (
    <>
      <LeaveGame
        sessionId={sessionId}
        description="If the host plays another round, you'll miss it."
        size="xl"
        className="text-md!"
      />
      <p className="text-center text-label text-muted">
        Stay here if you want to play again. The host can start another round.
      </p>
    </>
  );
}
