import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getSession } from "../services/apiSession";

export default function JoinPanel({ as = "h2", className = "" }) {
  const Heading = as;
  const [sessionCode, setSessionCode] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  async function handleJoin(e) {
    e.preventDefault();
    if (!sessionCode) return;
    if (sessionCode.length !== 6) {
      toast.error("Enter all six digits");
      return;
    }

    setIsSearching(true);
    try {
      await getSession(sessionCode);
    } catch {
      toast.error("No game found with that code");
      setIsSearching(false);
      return;
    }
    navigate(`/game/${sessionCode}`);
  }

  return (
    <form
      onSubmit={handleJoin}
      className={`flex flex-col items-center justify-center gap-5.5 rounded-card bg-backstage p-6 text-center md:p-8 ${className}`}
    >
      <Heading className="font-display text-[1.375rem] leading-tight text-spotlight">
        Got a code?
      </Heading>
      <label htmlFor="code" className="text-label text-muted">
        Enter the six digits on the host's screen
      </label>
      <input
        id="code"
        inputMode="numeric"
        autoComplete="off"
        placeholder="000000"
        value={sessionCode}
        onChange={(e) => setSessionCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        className="w-full rounded-row border-3 border-rim bg-stage py-3.5 pr-2 pl-4 text-center font-display text-3xl tracking-[0.2em] text-spotlight placeholder:text-faint sm:text-[2.75rem] sm:tracking-[0.3em] lg:text-4xl xl:text-[2.75rem]"
      />
      <button
        type="submit"
        disabled={isSearching}
        className="size-42 cursor-pointer rounded-full border-8 border-buzzer-rim bg-buzzer-bright font-display text-2xl leading-[1.1] text-white shadow-big-buzzer transition active:translate-y-1 disabled:cursor-wait disabled:opacity-70"
      >
        {isSearching ? (
          "WAIT"
        ) : (
          <>
            BUZZ
            <br />
            IN
          </>
        )}
      </button>
    </form>
  );
}
