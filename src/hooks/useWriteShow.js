import { useAuth } from "../contexts/AuthContext";
import { useCreateGame, useGenerateGame } from "./useGame";
import { useCreateQuestions } from "./useQuestions";

// Generates a show from a prompt, then saves the game and its questions
export function useWriteShow() {
  const { user } = useAuth();
  const { generateGame, isLoading: isGenerating } = useGenerateGame();
  const { createGame, isCreating } = useCreateGame();
  const { createQuestions, isCreatingQuestions } = useCreateQuestions();

  const isWriting = isGenerating || isCreating || isCreatingQuestions;

  function writeShow({ prompt, numQuestions, isPrivate }, { onSuccess }) {
    const finalPrompt = `${prompt} with ${numQuestions || 5} questions`;

    generateGame(finalPrompt, {
      onSuccess: (data) => {
        const newGame = {
          title: data.title,
          description: data.description,
          category: data.category,
          ownerId: user?.id,
          gameType: "Trivia",
          isPrivate,
        };

        createGame(newGame, {
          onSuccess: (savedGame) => {
            const questions = data.questions.map((q) => ({
              ...q,
              gameId: savedGame.id,
              user_id: user?.id,
              points: 20,
            }));

            createQuestions(questions, {
              onSuccess: () => onSuccess({ ...savedGame, questions }),
            });
          },
        });
      },
    });
  }

  return { writeShow, isWriting };
}
