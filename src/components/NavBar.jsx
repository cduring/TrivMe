import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useSignOut } from "../hooks/useAuth";
import Button from "./Button";
import Logo from "./Logo";

const linkBase = "px-3 py-3 text-base no-underline md:px-4";
const linkIdle = "font-semibold text-cue hover:text-spotlight-soft";
const linkActive =
  "font-extrabold text-spotlight shadow-[inset_0_-3px_0_var(--color-spotlight)]";

function NavBar() {
  const { isAuthenticated } = useAuth();
  const { signOut, isSigningOut } = useSignOut();
  const { pathname } = useLocation();
  // A show being reviewed isn't saved yet, so it's still being created
  const isCreatingShow = /^\/create(\/review)?\/?$/.test(pathname);
  const isEditingShow = pathname.startsWith("/create/") && !isCreatingShow;
  const accountLink =
    "cursor-pointer px-2 py-3 text-sm font-semibold text-muted hover:text-cue";

  return (
    <header className="mx-auto flex w-full max-w-stage flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-6 md:px-10">
      <Logo badge="ON AIR" to="/" />
      <nav aria-label="Main" className="flex flex-wrap items-center gap-x-1 gap-y-2 max-md:-ml-3 md:gap-x-2">
        <Link
          to="/create"
          aria-current={isCreatingShow ? "page" : undefined}
          className={`${linkBase} ${isCreatingShow ? linkActive : linkIdle}`}
        >
          Create
        </Link>
        <Link to="/#browse" className={`${linkBase} ${linkIdle}`}>
          Browse
        </Link>
        <Link
          to="/#my-shows"
          aria-current={isEditingShow ? "page" : undefined}
          className={`${linkBase} ${isEditingShow ? linkActive : linkIdle}`}
        >
          My shows
        </Link>
        <Button to="/join" className="text-base max-md:ml-3">
          Join a game
        </Button>
        {isAuthenticated ? (
          <button
            type="button"
            disabled={isSigningOut}
            onClick={() => signOut()}
            className={accountLink}
          >
            Log out
          </button>
        ) : (
          <Link to="/login" className={accountLink}>
            Log in
          </Link>
        )}
      </nav>
    </header>
  );
}

export default NavBar;
