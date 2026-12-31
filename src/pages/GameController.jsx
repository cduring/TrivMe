import { useEffect } from "react";
import WaitingRoom from "../components/WaitingRoom";
import TriviaGame from "./TriviaGame";
import TriviaGameEnd from "../components/TriviaGameEnd";
import { useParams } from "react-router";
import { useGetSession } from "../hooks/useSession";
import { useGetGame } from "../hooks/useGame";
import { useCreatePlayer } from "../hooks/usePlayer";
import { usePlayerContext } from "../contexts/PlayerContext";
import Spinner from "./Spinner";
import Error from "../components/Error";

function GameController() {
  const { sessionCode } = useParams();
  const {
    session,
    isLoadingSession,
    error: sessionError,
  } = useGetSession(sessionCode);
  const { createPlayer, error: joinError } = useCreatePlayer(session?.id);
  const {
    game,
    isLoadingGame,
    error: gameError,
  } = useGetGame(session?.gameId, {
    enabled: !!session?.gameId,
  });

  const { currentPlayer } = usePlayerContext();
  const sessionId = session?.id;
  const hasJoined = !!sessionId && currentPlayer?.sessionId === sessionId;
  const shouldJoin = !!sessionId && !!game && !hasJoined;

  // On a timer, because in development React runs effects twice on mount. The
  // first run is cancelled, so you don't join twice.
  useEffect(() => {
    if (!shouldJoin) return;

    const timer = setTimeout(() => createPlayer({ sessionId, score: 0 }));
    return () => clearTimeout(timer);
  }, [shouldJoin, sessionId, createPlayer]);

  if (isLoadingSession) return <Spinner />;
  if (sessionError) return <Error message="Session not found" />;
  if (isLoadingGame) return <Spinner />;
  if (gameError) return <Error message="Game not found" />;

  if (!hasJoined)
    return joinError ? (
      <Error message="We couldn't add you to the game" />
    ) : (
      <Spinner />
    );

  const { status } = session;

  if (status === "waiting") {
    return <WaitingRoom game={game} gameSession={session} />;
  } else if (status === "active") {
    return <TriviaGame game={game} session={session} />;
  } else if (status === "finished") {
    return <TriviaGameEnd game={game} session={session} />;
  } else {
    return <Error message="Session state not recognized" />;
  }

}

export default GameController;
