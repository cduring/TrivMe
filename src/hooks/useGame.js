import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createGame as createGameApi,
  deleteGame as deleteGameApi,
  getGame,
  getGames,
  saveShow as saveShowApi,
  updateGame as updateGameApi,
} from "../services/apiGames";
import toast from "react-hot-toast";
import { clearDraft } from "../utils/showDraft";

export function useCreateGame() {
  const queryClient = useQueryClient();

  const { mutate: createGame, isPending: isCreating } = useMutation({
    mutationFn: createGameApi,
    onSuccess: () => {
      toast.success("Game has successfully been created!");
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, createGame };
}

// Saves a reviewed draft: the game and all its questions
export function useSaveShow() {
  const queryClient = useQueryClient();

  const { mutate: saveShow, isPending: isSavingShow } = useMutation({
    mutationFn: ({ game, questions }) => saveShowApi(game, questions),
    onSuccess: () => {
      clearDraft();
      queryClient.invalidateQueries({ queryKey: ["games"] });
      toast.success("Show saved!");
    },
    onError: (err) => toast.error(err.message),
  });

  return { saveShow, isSavingShow };
}

export function useUpdateGame() {
  const queryClient = useQueryClient();

  const { mutate: updateGame, isPending: isUpdatingGame } = useMutation({
    mutationFn: ({ id, details }) => updateGameApi(id, details),
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
      // Wait, so the page already shows the new details when the form closes
      await queryClient.invalidateQueries({ queryKey: ["game"] });
      toast.success("Show details saved!");
    },
    onError: (err) => toast.error(err.message),
  });

  return { updateGame, isUpdatingGame };
}

export function useDeleteGame() {
  const queryClient = useQueryClient();

  const { mutate: deleteGame, isPending: isDeletingGame } = useMutation({
    mutationFn: deleteGameApi,
    onSuccess: (_, id) => {
      // Removed right away, so the home page doesn't briefly list it
      queryClient.setQueryData(["games"], (games) =>
        games?.filter((game) => game.id !== id)
      );
      queryClient.invalidateQueries({ queryKey: ["games"] });
      // Not refetched, because the edit page is still open and the show is gone
      queryClient.invalidateQueries({
        queryKey: ["game", String(id)],
        refetchType: "none",
      });
      toast.success("Show deleted!");
    },
    onError: (err) => toast.error(err.message),
  });

  return { deleteGame, isDeletingGame };
}

export function useGetGame(id, options = {}) {
  const {
    data: game,
    isPending: isLoadingGame,
    error,
  } = useQuery({
    queryFn: () => getGame(id),
    queryKey: ["game", id],
    staleTime: 5 * 60 * 1000,
    ...options,
  });

  return { isLoadingGame, game, error };
}

export function useGetGames() {
  const {
    data: games,
    isPending: isLoadingGames,
    error,
  } = useQuery({
    queryFn: getGames,
    queryKey: ["games"],
    staleTime: 5 * 60 * 1000,
  });

  return { games, isLoadingGames, error };
}
