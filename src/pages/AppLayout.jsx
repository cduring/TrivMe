import { Outlet, useLocation } from "react-router";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

// Live games and log in are full-screen sets with their own headers
const FULL_SCREEN_ROUTES = /^\/(game\/|login|signup)/;

function AppLayout() {
  const { pathname } = useLocation();

  if (FULL_SCREEN_ROUTES.test(pathname))
    return (
      <main className="flex min-h-dvh w-full flex-col overflow-x-hidden bg-studio px-5 py-6 font-sans text-cue md:px-12 md:py-7">
        <Outlet />
      </main>
    );

  return (
    <div className="flex min-h-dvh w-full flex-col overflow-x-hidden bg-studio font-sans text-cue">
      <NavBar />
      <main className="mx-auto flex w-full max-w-stage flex-1 flex-col px-5 pt-6 pb-20 md:px-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default AppLayout;
