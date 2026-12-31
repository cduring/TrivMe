import { useEffect } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import {
  getPlayers,
  createPlayer as createPlayerApi,
  deletePlayer as deletePlayerApi,
  updatePlayer as updatePlayerApi,
  updatePlayers as updatePlayersApi,
} from "../services/apiPlayers";
import { usePlayerContext } from "../contexts/PlayerContext";
import supabase from "../services/supabase";
import toast from "react-hot-toast";

export function useGetPlayers(sessionId) {
  const queryClient = useQueryClient();

  const {
    data: players,
    isPending: isLoadingPlayers,
    error,
  } = useQuery({
    queryFn: () => getPlayers(sessionId),
    queryKey: ["players", sessionId],
    staleTime: 20 * 1000,
    enabled: !!sessionId,
  });

  useEffect(function() {
    const channel = supabase
    .channel(`realtime-players-${sessionId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'gamePlayers',
        filter: `sessionId=eq.${sessionId}`,
      },
      (payload) => {
        console.log(`Update for players in session ${sessionId} received!`);
        queryClient.invalidateQueries({ queryKey: ["players", sessionId] });
      }
    )
    // Supabase doesn't send deletes to the filtered listener above, so this one
    // hears about every session and picks out the players in this one
    .on(
      'postgres_changes',
      { event: 'DELETE', schema: 'public', table: 'gamePlayers' },
      ({ old: deleted }) => {
        const players = queryClient.getQueryData(["players", sessionId]);
        if (players?.some(({ id }) => id === deleted.id))
          queryClient.invalidateQueries({ queryKey: ["players", sessionId] });
      }
    ).subscribe();

    return () => supabase.removeChannel(channel);
  }, [queryClient, sessionId]);

  return { players, isLoadingPlayers, error };
}

export function useCreatePlayer(sessionId) {
  const queryClient = useQueryClient();
  const { setCurrentPlayer } = usePlayerContext();

  const {
    mutate: createPlayer,
    isPending: isCreatingPlayer,
    error,
  } = useMutation({
    mutationFn: createPlayerApi,
    onSuccess: (player) => {
      // Set in both React Query cache and context
      queryClient.setQueryData(["currentPlayer"], player);
      setCurrentPlayer(player);
      queryClient.invalidateQueries({ queryKey: ["players", sessionId] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreatingPlayer, createPlayer, error };
}

export function useDeletePlayer(sessionId) {
  const queryClient = useQueryClient();
  const { clearPlayer } = usePlayerContext();

  const { mutate: deletePlayer, isPending: isDeletingPlayer } = useMutation({
    mutationFn: (id) => deletePlayerApi(id),
    onSuccess: () => {
      // Clear from context and cache
      clearPlayer();
      queryClient.setQueryData(["currentPlayer"], null);
      queryClient.invalidateQueries({ queryKey: ["players", sessionId] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeletingPlayer, deletePlayer };
}

export function useUpdatePlayer(sessionId) {
  const queryClient = useQueryClient();
  const { setCurrentPlayer } = usePlayerContext();

  const { mutate: updatePlayer, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, updates }) => updatePlayerApi(id, updates),
    onSuccess: (player) => {
      queryClient.setQueryData(["currentPlayer"], player);
      setCurrentPlayer(player);
      queryClient.invalidateQueries({ queryKey: ["players", sessionId] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isUpdating, updatePlayer };
}

export function useUpdatePlayers(sessionId) {
  const queryClient = useQueryClient();

  const { mutate:updatePlayers, isPending: isUpdating } = useMutation({
    mutationFn: (updates) => updatePlayersApi(sessionId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["players", sessionId] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isUpdating, updatePlayers };
}

