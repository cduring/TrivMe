import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiMagnifyingGlass } from "react-icons/hi2";
import toast from "react-hot-toast";
import Button from "../components/Button";
import CueCard from "../components/CueCard";
import EmptyStage from "../components/EmptyStage";
import Error from "../components/Error";
import GameList from "../components/GameList";
import { Select } from "../components/Input";
import JoinPanel from "../components/JoinPanel";
import Kicker from "../components/Kicker";
import Marquee from "../components/Marquee";
import QuestionCountInput from "../components/QuestionCountInput";
import TopicField from "../components/TopicField";
import { useAuth } from "../contexts/AuthContext";
import { useShowWriter } from "../contexts/ShowWriterContext";
import { useGetGames } from "../hooks/useGame";
import { CATEGORIES } from "../utils/constants";
import { loadDraft } from "../utils/showDraft";
import Spinner from "./Spinner";

function Home() {
  const { games, isLoadingGames, error: gamesError } = useGetGames();
  const { user, isAuthenticated, isLoading: isLoadingUser } = useAuth();
  const { hash, key } = useLocation();
  const [category, setCategory] = useState("Any");
  const [searchQuery, setSearchQuery] = useState("");

  const isLoading = isLoadingUser || isLoadingGames;
  const isFiltering = category !== "Any" || searchQuery !== "";

  const matchingGames = useMemo(
    () =>
      (games ?? []).filter(
        (game) =>
          (category === "Any" || game.category === category) &&
          game.title.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [games, category, searchQuery],
  );
  const userGames = matchingGames.filter((game) => game.ownerId === user?.id);
  const publicGames = matchingGames.filter(
    (game) => !game.isPrivate && game.ownerId !== user?.id,
  );

  // Browse and My shows in the nav are sections of this page
  useEffect(
    function () {
      if (isLoading || !hash) return;
      document.getElementById(hash.slice(1))?.scrollIntoView();
    },
    [isLoading, hash, key],
  );

  if (isLoading) return <Spinner />;
  if (gamesError) return <Error />;

  return (
    <div className="flex flex-col gap-18">
      <Marquee
        frame="hero"
        bulbs={24}
        className="flex flex-col gap-9 px-5 pt-7 pb-8 md:px-12 md:pb-12"
      >
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-5">
            <Kicker>Tonight's episode is yours</Kicker>
            <h1 className="font-display text-hero leading-[1.02]">
              Host your own <span className="text-spotlight">game show.</span>
            </h1>
            <p className="max-w-130 text-lead text-soft">
              Type a topic, AI writes the questions, and the whole room plays
              live with a six-digit code.
            </p>
            <QuickWriteForm />
            <Link
              to="/create"
              state={{ mode: "create" }}
              className="self-start text-label text-spotlight underline hover:text-spotlight-soft"
            >
              Or build it question by question
            </Link>
          </div>
          <JoinPanel />
        </div>
      </Marquee>

      <section id="browse" className="flex scroll-mt-6 flex-col gap-7">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-display text-section leading-tight">
            Pick a category
          </h2>
          <div className="flex w-full flex-wrap gap-3 md:w-auto">
            <label className="flex h-12 grow items-center gap-2.5 rounded-full bg-stage px-4.5 focus-within:inset-ring-2 focus-within:inset-ring-spotlight">
              <HiMagnifyingGlass
                aria-hidden="true"
                className="size-5 shrink-0 text-muted"
              />
              <input
                type="search"
                aria-label="Search shows"
                placeholder="Search shows"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-w-0 bg-transparent text-base text-cue outline-none placeholder:text-muted md:w-50"
              />
            </label>
            <Select
              tone="stage"
              aria-label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="max-md:w-full"
            >
              <option value="Any">Any category</option>
              {CATEGORIES.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </Select>
          </div>
        </div>
        {publicGames.length > 0 ? (
          <GameList games={publicGames} />
        ) : (
          <EmptyStage>
            {isFiltering
              ? "No shows match. Try another search or category."
              : "No public shows yet."}
          </EmptyStage>
        )}
      </section>

      <section id="my-shows" className="flex scroll-mt-6 flex-col gap-7">
        <MyShows
          games={userGames}
          isAuthenticated={isAuthenticated}
          isFiltering={isFiltering}
        />
      </section>
    </div>
  );
}

function MyShows({ games, isAuthenticated, isFiltering }) {
  if (games.length > 0)
    return (
      <>
        <h2 className="font-display text-section leading-tight">Your shows</h2>
        <GameList games={games} />
      </>
    );

  const title = (
    <h2 className="font-display text-[1.625rem] leading-tight">Your shows</h2>
  );

  if (!isAuthenticated)
    return (
      <EmptyStage title={title} action={<Button to="/login">Log in</Button>}>
        Log in to write shows and keep them here.
      </EmptyStage>
    );

  if (isFiltering)
    return (
      <EmptyStage title={title}>
        None of your shows match this search.
      </EmptyStage>
    );

  return (
    <EmptyStage
      title={title}
      action={<Button to="/create">Write your first show</Button>}
    >
      You haven't hosted anything yet. The stage is empty.
    </EmptyStage>
  );
}

function QuickWriteForm() {
  const [prompt, setPrompt] = useState("");
  const [numQuestions, setNumQuestions] = useState(10);
  const [isPrivate, setIsPrivate] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { writeShow, isWriting, clearAttempt } = useShowWriter();
  const navigate = useNavigate();
  const unsavedShow = isWriting ? null : loadDraft(user?.id);

  function handleSubmit(e) {
    e.preventDefault();
    if (!prompt.trim()) return;
    if (!isAuthenticated) {
      toast.error("Log in to write a show");
      navigate("/login");
      return;
    }

    writeShow({ prompt, numQuestions, isPrivate });
    navigate("/create/review");
  }

  return (
    <CueCard
      as="form"
      onSubmit={handleSubmit}
      className="flex -rotate-[0.6deg] flex-col gap-3.5 p-5"
    >
      <TopicField
        id="topic"
        rows={2}
        value={prompt}
        onChange={setPrompt}
        disabled={isWriting}
        className="pb-2.5 text-lg max-sm:min-h-22"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-label font-semibold">
          <label className="flex items-center gap-2">
            Questions
            <QuestionCountInput
              value={numQuestions}
              onChange={setNumQuestions}
              disabled={isWriting}
              className="w-16! px-1! text-center font-extrabold!"
            />
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={isPrivate}
              disabled={isWriting}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="size-5 accent-buzzer"
            />
            Private
          </label>
        </div>
        <Button
          type="submit"
          variant="buzzer"
          disabled={isWriting}
          className="text-base"
        >
          {isWriting ? "Writing..." : "Write my show"}
        </Button>
      </div>
      {isWriting && (
        <p className="border-t-2 border-cue-rule pt-3.5 text-label text-cue-muted">
          Your show is being written.{" "}
          <Link
            to="/create/review"
            className="font-semibold text-ink underline"
          >
            See how it's going
          </Link>
        </p>
      )}
      {unsavedShow && (
        <p className="border-t-2 border-cue-rule pt-3.5 text-label break-words text-cue-muted">
          Writing a new show replaces your unsaved one, "{unsavedShow.title}".{" "}
          <Link
            to="/create/review"
            onClick={clearAttempt}
            className="font-semibold text-ink underline"
          >
            Review it first
          </Link>
        </p>
      )}
    </CueCard>
  );
}

export default Home;
