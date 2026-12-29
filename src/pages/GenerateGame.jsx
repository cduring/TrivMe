import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import CueCard from "../components/CueCard";
import FormRow from "../components/FormRow";
import QuestionCountInput from "../components/QuestionCountInput";
import TopicField from "../components/TopicField";
import VisibilityField from "../components/VisibilityField";
import WrittenShow from "../components/WrittenShow";
import { useAuth } from "../contexts/AuthContext";
import { useShowWriter } from "../contexts/ShowWriterContext";
import { loadDraft } from "../utils/showDraft";

function GenerateGame() {
  const { user } = useAuth();
  // The review page hands back the request when the writing is cancelled or fails
  const request = useLocation().state?.request;
  const [prompt, setPrompt] = useState(request?.prompt ?? "");
  const [numQuestions, setNumQuestions] = useState(request?.numQuestions ?? 10);
  const [isPrivate, setIsPrivate] = useState(request?.isPrivate ?? false);
  const { writeShow, isWriting, clearAttempt } = useShowWriter();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!prompt.trim()) return;
    writeShow({ prompt, numQuestions, isPrivate });
    navigate("/create/review");
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">
      <CueCard
        as="form"
        onSubmit={handleSubmit}
        className="flex min-w-0 flex-col gap-5.5 p-5 md:p-7"
      >
        <div className="flex flex-col gap-2.5">
          <TopicField
            id="show-topic"
            rows={3}
            value={prompt}
            onChange={setPrompt}
            disabled={isWriting}
            className="pb-3 text-prompt font-semibold max-sm:min-h-34"
          />
        </div>
        <div className="sm:max-w-60">
          <FormRow label="Questions">
            <QuestionCountInput
              required
              value={numQuestions}
              onChange={setNumQuestions}
              disabled={isWriting}
              className="font-extrabold!"
            />
          </FormRow>
        </div>
        <VisibilityField
          isPrivate={isPrivate}
          onChange={setIsPrivate}
          disabled={isWriting}
        />
        <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-cue-rule pt-5">
          <p className="text-label text-cue-muted">
            You can review and edit it before it's saved.
          </p>
          <Button type="submit" variant="buzzer" size="lg" disabled={isWriting}>
            {isWriting ? "Writing..." : "Write my show"}
          </Button>
        </div>
      </CueCard>

      <div className="min-w-0">
        <WrittenShow
          draft={loadDraft(user?.id)}
          isWriting={isWriting}
          onReview={clearAttempt}
        />
      </div>
    </div>
  );
}

export default GenerateGame;
