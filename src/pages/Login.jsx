import { useLocation } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import Button from "../components/Button";
import NoticePanel from "../components/NoticePanel";
import { useAuth } from "../contexts/AuthContext";
import { useSignOut } from "../hooks/useAuth";

function Login() {
  const { pathname } = useLocation();
  const mode = pathname.endsWith("/signup") ? "signup" : "login";
  const { isAuthenticated } = useAuth();
  const { signOut, isSigningOut } = useSignOut();

  if (isAuthenticated)
    return (
      <NoticePanel
        kicker="Contestant check-in"
        title="You're already logged in."
        actions={
          <>
            <Button size="lg" to="/">
              Back to home
            </Button>
            <Button
              variant="outline"
              size="lg"
              disabled={isSigningOut}
              onClick={() => signOut()}
            >
              {isSigningOut ? "Logging out..." : "Log out"}
            </Button>
          </>
        }
      />
    );

  // The key clears the form when switching between log in and sign up
  return <AuthForm key={mode} mode={mode} />;
}

export default Login;
