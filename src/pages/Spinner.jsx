import BulbRow from "../components/BulbRow";

function Spinner() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-100 flex items-center justify-center bg-studio/70 backdrop-blur-xs"
    >
      <BulbRow count={9} className="gap-3.5" />
    </div>
  );
}

export default Spinner;
