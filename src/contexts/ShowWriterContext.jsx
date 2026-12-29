import { useMutation } from "@tanstack/react-query";
import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";
import { generateGame } from "../services/apiGames";
import { loadAttempt, saveAttempt, saveDraft } from "../utils/showDraft";
import { useAuth } from "./AuthContext";

const ShowWriterContext = createContext();

async function writeDraft({ prompt, numQuestions, isPrivate, ownerId }) {
  const data = await generateGame(`${prompt} with ${numQuestions} questions`);

  return {
    title: data.title,
    description: data.description,
    category: data.category,
    ownerId,
    gameType: "Trivia",
    isPrivate,
    questions: data.questions.map(({ text, options, answer }, i) => ({
      id: i, // Only for the review page. The database sets the real one.
      text,
      options,
      // An answer that isn't one of the options has to be chosen by hand
      answer: options[answer] === undefined ? null : answer,
      points: 20,
    })),
  };
}

function isOnReviewPage() {
  return window.location.pathname.startsWith("/create/review");
}

// Writes shows with AI. It lives above the pages, so the writing carries on
// while the user moves between them. A finished show is kept as a draft, and
// nothing reaches the database until the user saves it.
export function ShowWriterProvider({ children }) {
  const { user } = useAuth();
  // What AI was asked for, with a status of "writing" or "failed". It's null
  // once the show is written.
  const [attempt, setAttempt] = useState(loadAttempt);
  const { mutate, reset } = useMutation({
    mutationFn: writeDraft,
    networkMode: "always", // Offline, fail right away instead of waiting
  });

  function updateAttempt(next) {
    saveAttempt(next);
    setAttempt(next);
  }

  function writeShow({ prompt, numQuestions, isPrivate }) {
    const request = {
      prompt: prompt.trim(),
      numQuestions: numQuestions || 5,
      isPrivate,
      ownerId: user.id,
    };

    updateAttempt({ ...request, status: "writing" });
    // These don't run if the attempt is cleared or replaced first
    mutate(request, {
      onSuccess: (draft) => {
        saveDraft(draft);
        updateAttempt(null);
        if (!isOnReviewPage())
          toast.success("Your show is ready! Go to Create to review it.");
      },
      onError: () => {
        if (isOnReviewPage()) {
          updateAttempt({ ...request, status: "failed" });
          return;
        }
        updateAttempt(null);
        toast.error("Your show couldn't be written. Please try again.");
      },
    });
  }

  function clearAttempt() {
    reset();
    updateAttempt(null);
  }

  const ownAttempt = attempt?.ownerId === user?.id ? attempt : null;
  const value = {
    attempt: ownAttempt,
    isWriting: ownAttempt?.status === "writing",
    writeShow,
    clearAttempt,
  };

  return (
    <ShowWriterContext.Provider value={value}>
      {children}
    </ShowWriterContext.Provider>
  );
}

export function useShowWriter() {
  const context = useContext(ShowWriterContext);
  if (!context) {
    throw new Error("useShowWriter must be used within a ShowWriterProvider");
  }
  return context;
}
