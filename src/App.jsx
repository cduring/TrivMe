import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Join from "./pages/Join";
import GameController from "./pages/GameController";
import PageNotFound from "./pages/PageNotFound";
import CreateController from "./pages/CreateController";
import QuestionBuilder from "./pages/QuestionBuilder";
import ReviewShow from "./pages/ReviewShow";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./contexts/AuthContext";
import { PlayerProvider } from "./contexts/PlayerContext";
import { ShowWriterProvider } from "./contexts/ShowWriterContext";
import { Toaster } from "react-hot-toast";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <PlayerProvider>
          <ShowWriterProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  <Route index element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Login />} />
                  <Route path="/join" element={<Join />} />
                  <Route path="/game/:sessionCode" element={<GameController />} />
                  <Route path="/create" element={<CreateController />} />
                  <Route path="/create/review" element={<ReviewShow />} />
                  <Route path="/create/:gameId" element={<QuestionBuilder />} />
                  <Route path="*" element={<PageNotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </ShowWriterProvider>
        </PlayerProvider>
      </AuthProvider>
      {import.meta.env.DEV && <ReactQueryDevtools />}
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 5000,
          },
          style: {
            fontSize: "16px",
            fontWeight: 600,
            maxWidth: "500px",
            padding: "14px 20px",
            borderRadius: "var(--radius-tile)",
            backgroundColor: "var(--color-cue)",
            color: "var(--color-ink)",
          },
        }}
      />
    </QueryClientProvider>
  );
}

export default App;
