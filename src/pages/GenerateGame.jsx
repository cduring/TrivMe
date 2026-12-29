import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "../components/Button";
import CueCard from "../components/CueCard";
import FormRow from "../components/FormRow";
import QuestionCountInput from "../components/QuestionCountInput";
import TopicField from "../components/TopicField";
import VisibilityField from "../components/VisibilityField";
import WrittenShow from "../components/WrittenShow";
import { useWriteShow } from "../hooks/useWriteShow";

function GenerateGame() {
  const { state } = useLocation(); // Home hands over a show it has just written
  const [show, setShow] = useState(state?.show ?? null);
  const [prompt, setPrompt] = useState("");
  const [numQuestions, setNumQuestions] = useState(10);
  const [isPrivate, setIsPrivate] = useState(false);
  const { writeShow, isWriting } = useWriteShow();
  const resultRef = useRef(null);

  // On phones the result sits below the form, so bring it into view
  useEffect(
    function () {
      if (isWriting || show)
        resultRef.current?.scrollIntoView({ block: "nearest" });
    },
    [isWriting, show]
  );

  function handleSubmit(e) {
    e.preventDefault();
    if (!prompt.trim()) return;
    writeShow({ prompt, numQuestions, isPrivate }, { onSuccess: setShow });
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
            You can edit every question before you play.
          </p>
          <Button type="submit" variant="buzzer" size="lg" disabled={isWriting}>
            {isWriting ? "Writing..." : "Write my show"}
          </Button>
        </div>
      </CueCard>

      <div ref={resultRef} className="min-w-0 scroll-my-6">
        <WrittenShow show={show} isWriting={isWriting} />
      </div>
    </div>
  );
}

export default GenerateGame;
