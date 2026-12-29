import { useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineTrash } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import ConfirmAction from "../components/ConfirmAction";
import DraftQuestion from "../components/DraftQuestion";
import EditDetails from "../components/EditDetails";
import Modal from "../components/Modal";
import NoticePanel from "../components/NoticePanel";
import QuestionList from "../components/QuestionList";
import ShowSummary from "../components/ShowSummary";
import WritingShow from "../components/WritingShow";
import { useAuth } from "../contexts/AuthContext";
import { useShowWriter } from "../contexts/ShowWriterContext";
import { useSaveShow } from "../hooks/useGame";
import { findFirstProblem } from "../utils/questions";
import { clearDraft, loadDraft, saveDraft } from "../utils/showDraft";
import Spinner from "./Spinner";

// Where a show is written by AI, then checked and edited before it's saved
export default function ReviewShow() {
  const { user, isAuthenticated, isLoading: isLoadingUser } = useAuth();

  if (isLoadingUser) return <Spinner />;

  if (!isAuthenticated)
    return (
      <NoticePanel
        kicker="Pre-production"
        title="Log in to review your show."
        actions={
          <Button size="lg" to="/login">
            Log in
          </Button>
        }
      />
    );

  return <ReviewStage key={user.id} userId={user.id} />;
}

// Writing, then either failed or ready to review
function ReviewStage({ userId }) {
  const { attempt, isWriting, writeShow, clearAttempt } = useShowWriter();
  const [sawWriting, setSawWriting] = useState(attempt !== null);
  const [isLeaving, setIsLeaving] = useState(false);
  const navigate = useNavigate();

  function handleEditTopic() {
    // Clearing shows the draft, so hide it until the form has opened
    setIsLeaving(true);
    clearAttempt();
    navigate("/create", { replace: true, state: { request: attempt } });
  }

  function handleBackToDraft() {
    setSawWriting(false);
    clearAttempt();
  }

  if (isLeaving) return null;

  if (isWriting)
    return <WritingShow attempt={attempt} onCancel={handleEditTopic} />;

  if (attempt)
    return (
      <NoticePanel
        kicker="Technical difficulties"
        title="Your show didn't get written."
        actions={
          <>
            <Button size="lg" onClick={() => writeShow(attempt)}>
              Try again
            </Button>
            <Button variant="outline" size="lg" onClick={handleEditTopic}>
              Edit topic
            </Button>
            {loadDraft(userId) && (
              <Button variant="outline" size="lg" onClick={handleBackToDraft}>
                Back to my unsaved show
              </Button>
            )}
          </>
        }
      >
        The writing stopped before it was finished. You can try again or change
        the topic.
      </NoticePanel>
    );

  return (
    <>
      {sawWriting && (
        <p role="status" className="sr-only">
          Your show is ready to review.
        </p>
      )}
      <DraftReview userId={userId} isRevealing={sawWriting} />
    </>
  );
}

// isRevealing is for a show the user has just watched being written
function DraftReview({ userId, isRevealing }) {
  const [draft, setDraft] = useState(() => loadDraft(userId));
  const { saveShow, isSavingShow } = useSaveShow();
  const navigate = useNavigate();

  if (!draft)
    return (
      <NoticePanel
        kicker="Pre-production"
        title="Nothing to review."
        actions={
          <Button size="lg" to="/create">
            Write a show
          </Button>
        }
      >
        Write a show with AI and it will wait here until you save it.
      </NoticePanel>
    );

  const { questions, ...details } = draft;

  function updateDraft(changes) {
    const updated = { ...draft, ...changes };
    saveDraft(updated);
    setDraft(updated);
  }

  function handleSave() {
    const problem = findFirstProblem(questions);
    if (problem) {
      toast.error(problem);
      return;
    }

    saveShow(
      {
        game: details,
        questions: questions.map(({ text, options, answer, points }) => ({
          text,
          options,
          answer,
          points,
        })),
      },
      // Replaced, so Back doesn't return to an empty review page
      { onSuccess: ({ id }) => navigate(`/create/${id}`, { replace: true }) }
    );
  }

  function handleDiscard() {
    clearDraft();
    navigate("/create", { replace: true });
  }

  return (
    <div className="mx-auto flex w-full max-w-230 flex-col gap-9">
      <ShowSummary
        kicker="Not saved yet"
        show={details}
        questions={questions}
        isRevealing={isRevealing}
      >
        <Modal>
          <div className="flex flex-col gap-3.5">
            <Button
              variant="buzzer"
              size="xl"
              disabled={questions.length === 0 || isSavingShow}
              onClick={handleSave}
            >
              {isSavingShow ? "Saving..." : "Save show"}
            </Button>
            <Modal.Open opens="edit-details">
              <Button variant="outline" disabled={isSavingShow}>
                Edit title and details
              </Button>
            </Modal.Open>
            <Modal.Open opens="discard-show">
              <Button variant="danger" disabled={isSavingShow}>
                <HiOutlineTrash aria-hidden="true" className="size-4.5" />
                Discard show
              </Button>
            </Modal.Open>
          </div>
          <Modal.Window name="edit-details">
            <EditDetails
              game={details}
              submitLabel="Update details"
              onSave={(changes, { onSuccess }) => {
                updateDraft(changes);
                onSuccess();
              }}
            />
          </Modal.Window>
          <Modal.Window name="discard-show">
            <ConfirmAction
              kicker="Discard this show?"
              title={details.title}
              description="It hasn't been saved, so you won't be able to get it back."
              confirmLabel="Discard show"
              cancelLabel="Keep it"
              onAction={handleDiscard}
            />
          </Modal.Window>
        </Modal>
      </ShowSummary>
      <fieldset
        disabled={isSavingShow}
        className="min-w-0 disabled:opacity-60"
      >
        <QuestionList
          questions={questions}
          isRevealing={isRevealing}
          emptyMessage="No questions left. Discard this show and write another."
          renderQuestion={(question, number) => (
            <DraftQuestion
              question={question}
              number={number}
              onChange={(updated) =>
                updateDraft({
                  questions: questions.map((q) =>
                    q.id === updated.id ? updated : q
                  ),
                })
              }
              onDelete={() =>
                updateDraft({
                  questions: questions.filter((q) => q.id !== question.id),
                })
              }
            />
          )}
        />
      </fieldset>
    </div>
  );
}
