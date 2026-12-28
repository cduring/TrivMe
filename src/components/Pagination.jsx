export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap justify-center gap-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          type="button"
          aria-label={`Page ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
          onClick={() => onPageChange(page)}
          className={`size-11 cursor-pointer rounded-field font-display text-base ${
            currentPage === page
              ? "bg-spotlight text-studio"
              : "bg-stage text-soft hover:bg-board"
          }`}
        >
          {page}
        </button>
      ))}
    </nav>
  );
}
