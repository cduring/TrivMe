import { useState } from "react";
import GameItemV2 from "./GameItemV2";
import Pagination from "./Pagination";

const ITEMS_PER_PAGE = 9;

export default function GameList({ games }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(games.length / ITEMS_PER_PAGE);
  // A search can shrink the list below the page we were on
  const currentPage = Math.min(page, Math.max(1, totalPages));
  const displayedGames = games.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        {displayedGames.map((game) => (
          <GameItemV2 key={game.id} game={game} />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </>
  );
}
