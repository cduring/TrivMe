import { useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "../components/Button";
import Kicker from "../components/Kicker";
import NoticePanel from "../components/NoticePanel";
import { useAuth } from "../contexts/AuthContext";
import Create from "./Create";
import GenerateGame from "./GenerateGame";
import Spinner from "./Spinner";

const TABS = [
  { mode: "generate", label: "Conjure it with AI", panel: <GenerateGame /> },
  { mode: "create", label: "Build by hand", panel: <Create /> },
];

function CreateController() {
  const { state } = useLocation();
  const [mode, setMode] = useState(state?.mode ?? "generate");
  const { isLoading: isLoadingUser, isAuthenticated } = useAuth();

  if (isLoadingUser) return <Spinner />;

  if (!isAuthenticated)
    return (
      <NoticePanel
        kicker="Pre-production"
        title="Log in to write a show."
        actions={
          <>
            <Button size="lg" to="/login">
              Log in
            </Button>
            <Button variant="outline" size="lg" to="/signup">
              Sign up
            </Button>
          </>
        }
      >
        Your shows are saved to your account, so you can edit and host them
        again.
      </NoticePanel>
    );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-2.5">
          <Kicker>Pre-production</Kicker>
          <h1 className="font-display text-headline leading-none">
            Write a new show
          </h1>
        </div>
        <div
          role="tablist"
          aria-label="How to write it"
          className="flex gap-1.5 rounded-full bg-backstage p-1.5 max-sm:w-full"
        >
          {TABS.map((tab) => (
            <button
              key={tab.mode}
              type="button"
              role="tab"
              id={`${tab.mode}-tab`}
              aria-controls={`${tab.mode}-panel`}
              aria-selected={mode === tab.mode}
              onClick={() => setMode(tab.mode)}
              className="min-h-11.5 cursor-pointer rounded-full px-3 text-label font-semibold hover:text-spotlight-soft aria-selected:bg-spotlight aria-selected:font-extrabold aria-selected:text-studio max-sm:flex-1 sm:px-5.5"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Both stay mounted, so switching tabs never loses text or a show being written */}
      {TABS.map((tab) => (
        <div
          key={tab.mode}
          role="tabpanel"
          id={`${tab.mode}-panel`}
          aria-labelledby={`${tab.mode}-tab`}
          hidden={mode !== tab.mode}
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}

export default CreateController;
