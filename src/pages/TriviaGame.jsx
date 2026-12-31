import { useEffect, useLayoutEffect, useState } from "react";
import { usePlayerContext } from "../contexts/PlayerContext";
import { useGetQuestions } from "../hooks/useQuestions";
import { useUpdateSession } from "../hooks/useSession";
import { useCreateAnswer, useGetAnswers } from "../hooks/useAnswers";
import Spinner from "./Spinner";
import Error from "../components/Error";
import LeaveGame from "../components/LeaveGame";
import TriviaQuestionDisplay from "../components/TriviaQuestionDisplay";
import TriviaGameResults from "../components/TriviaGameResults";
import TriviaReady from "../components/TriviaReady";
import TriviaRoundHeader from "../components/TriviaRoundHeader";
import { useUpdatePlayer, useGetPlayers } from "../hooks/usePlayer";
import { DEFAULT_QUESTION_DURATION } from "../utils/constants";
import { loadPick, savePick } from "../utils/savedPick";
import { isHosting, isQuestionEndedEarly } from "../utils/session";

export default function TriviaGame({ game, session }) {
  const { currentPlayer } = usePlayerContext();
  const { questions, isLoadingQuestions } = useGetQuestions(game.id);
  const { updateSession, isUpdating } = useUpdateSession();
  const { createAnswer } = useCreateAnswer();
  const { answers: gameAnswers, isLoadingAnswers } = useGetAnswers(session.id);
  const { updatePlayer } = useUpdatePlayer(session.id);
  const { players = [] } = useGetPlayers(session.id);

  const [timeRemaining, setTimeRemaining] = useState(0);
  const [savedPick] = useState(() => loadPick(session, currentPlayer?.id));
  const [selectedAnswer, setSelectedAnswer] = useState(savedPick?.answer ?? null);
  const [showAnswers, setShowAnswers] = useState(false);
  const [isAnswerLocked, setIsAnswerLocked] = useState(savedPick !== null);
  const [scoreBeforeAnswer, setScoreBeforeAnswer] = useState(savedPick?.scoreBefore ?? 0);

  const currentQuestionId = session.currentQuestionId;
  const currentQuestion = currentQuestionId ? questions?.find((q) => q.id === currentQuestionId) : null;
  const questionIndex = currentQuestionId ? questions?.findIndex((q) => q.id === currentQuestionId) : null;
  const isLastQuestion = questions ? questionIndex === questions.length - 1 : false;
  const isHost = isHosting(session.id);
  const duration = session.questionDuration || DEFAULT_QUESTION_DURATION;
  const isEndedEarly = isQuestionEndedEarly(session);

  const answeredIds = new Set(
    gameAnswers
      ?.filter(({ questionId }) => questionId === currentQuestionId)
      .map(({ playerId }) => playerId)
  );
  const hasEveryoneAnswered =
    players.length > 0 && players.every(({ id }) => answeredIds.has(id));
  // Only the host's browser ends the question. The others follow the session.
  const shouldEndQuestion =
    isHost && hasEveryoneAnswered && !showAnswers && !isEndedEarly;

  const handleEndGame = () => {
    updateSession({
      id: session.id,
      updates: {
        status: "finished",
      },
    });
  };

  const handleNextQuestion = () => {
    if (!questions) return;
    
    let nextQuestionIndex;
    if (!currentQuestion) {
     nextQuestionIndex = 0;
    } else {
     nextQuestionIndex = questionIndex + 1;
    }
  
    if (nextQuestionIndex < questions.length) {
      const nextQuestion = questions[nextQuestionIndex];
      updateSession({
        id: session.id,
        updates: {
          currentQuestionId: nextQuestion.id,
          currentQuestionStartTime: new Date().toISOString(),
        },
      });
    } else {
      handleEndGame();
    }
  };

  // Timer logic. A layout effect, so a new question never paints with the last
  // one's "answers showing" state, which would give its answer away.
  useLayoutEffect(() => {
    if (!session.currentQuestionStartTime) return;

    const calculateTimeRemaining = () => {
      const now = new Date().getTime();
      const startTime = new Date(session.currentQuestionStartTime).getTime();
      const elapsed = Math.floor((now - startTime) / 1000);
      const remaining = isEndedEarly ? 0 : Math.max(0, duration - elapsed);
      setTimeRemaining(remaining);

      if (remaining === 0 && !showAnswers) {
        setShowAnswers(true);
      } else if (remaining > 0 && showAnswers) {
        // Reset showAnswers if we moved to next question (time > 0)
        setShowAnswers(false);
        setSelectedAnswer(null);
        setIsAnswerLocked(false);
      }
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);
    return () => clearInterval(interval);
  }, [session.currentQuestionStartTime, duration, showAnswers, isEndedEarly]);

  // If this doesn't save, the clock still ends the question
  useEffect(() => {
    if (!shouldEndQuestion) return;

    updateSession({
      id: session.id,
      updates: { currentQuestionEndedAt: new Date().toISOString() },
    });
  }, [shouldEndQuestion, session.id, updateSession]);

  const handleAnswerSelect = (answerIndex) => {
    if (!isAnswerLocked && timeRemaining > 0) {
      setSelectedAnswer(answerIndex);
      setIsAnswerLocked(true);

      // Submit answer
      if (currentPlayer) {
        setScoreBeforeAnswer(currentPlayer.score);
        savePick(session, currentPlayer.id, {
          answer: answerIndex,
          scoreBefore: currentPlayer.score,
        });
        const isCorrect = answerIndex === currentQuestion.answer;
        createAnswer({
          sessionId: session.id,
          playerId: currentPlayer.id, // Using player ID, not auth user ID
          questionId: currentQuestion.id,
          isCorrect,
          nickname: currentPlayer.nickname,
          // got rid of answer index field for now
        });
        if (isCorrect) {
          const updates = {score: currentPlayer.score + currentQuestion.points};
          updatePlayer({id: currentPlayer.id, updates});
        }
      }
    }
  };

  if (isLoadingQuestions || isLoadingAnswers) return <Spinner />;
  if (!questions) return <Error message="We couldn't load the questions." />;

  // The host runs the show, so they end the game instead of leaving it
  const leaveButton = !isHost && (
    <LeaveGame
      sessionId={session.id}
      description="You'll lose your score. You can come back with the same code, but you'll start from zero."
      size="sm"
    />
  );

  if (!currentQuestion)
    return (
      <TriviaReady
        title={game.title}
        players={players}
        isHost={isHost}
        isStarting={isUpdating}
        onStart={handleNextQuestion}
        leaveButton={leaveButton}
      />
    );

  // Points are saved as soon as you answer, but showing them would give it away
  const isScoreHeld = isAnswerLocked && !showAnswers;

  return (
    <div className="mx-auto flex w-full max-w-340 flex-1 flex-col gap-5 lg:gap-6.5">
      <TriviaRoundHeader
        number={questionIndex + 1}
        total={questions.length}
        player={currentPlayer}
        score={isScoreHeld ? scoreBeforeAnswer : currentPlayer?.score}
        timeRemaining={timeRemaining}
        duration={duration}
        isRevealed={showAnswers}
        isEndedEarly={isEndedEarly}
        leaveButton={leaveButton}
      />
      {showAnswers ? (
        <TriviaGameResults
          question={currentQuestion}
          answers={gameAnswers ?? []}
          players={players}
          currentPlayer={currentPlayer}
          selectedAnswer={selectedAnswer}
          isHost={isHost}
          isLastQuestion={isLastQuestion}
          isAdvancing={isUpdating}
          onNextQuestion={handleNextQuestion}
          onEndGame={handleEndGame}
        />
      ) : (
        <TriviaQuestionDisplay
          title={game.title}
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          isAnswerLocked={isAnswerLocked}
          onAnswerSelect={handleAnswerSelect}
        />
      )}
      {/* Wide screens have this in the header */}
      {leaveButton && (
        <div className="self-center lg:hidden">{leaveButton}</div>
      )}
    </div>
  );
}
