import supabase from "./supabase";

export async function createGame(game) {
  const { data, error } = await supabase
    .from("games")
    .insert([{ ...game }])
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error(error.message || "Game could not be created!");
  }

  return data;
}

export async function getGame(id) {
  const { data: game, error } = await supabase
    .from("games")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    throw new Error(error.message || "Game could not be found!");
  }

  return game;
}

export async function getGames() {
  const { data: games, error } = await supabase.from("games").select("*");

  if (error) {
    console.error(error);
    throw new Error(error.message || "Games could not be found!");
  }

  return games;
}

export async function updateGame(id, details) {
  const { data, error } = await supabase
    .from("games")
    .update(details)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    // PGRST116: no row was updated, so the database rules blocked it
    throw new Error(
      error.code === "PGRST116"
        ? "This show couldn't be changed. You may not have permission to edit it."
        : error.message || "Show could not be updated!"
    );
  }

  return data;
}

export async function deleteGame(id) {
  const { data, error } = await supabase
    .from("games")
    .delete()
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    // PGRST116: no row was deleted, so the database rules blocked it
    throw new Error(
      error.code === "PGRST116"
        ? "This show couldn't be deleted. You may not have permission to delete it."
        : error.message || "Show could not be deleted!"
    );
  }

  return data;
}

export async function generateGame(prompt) {
  const { data, error } = await supabase.functions.invoke("generate", {
    body: { text: prompt },
  });

  if (error) {
    console.error(error);
    throw new Error("Failed to generate game");
  }

  return data;
}
