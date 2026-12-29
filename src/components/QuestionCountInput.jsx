import { Input } from "./Input";
import { MAX_QUESTIONS } from "../utils/constants";

// Keeps the value between 1 and MAX_QUESTIONS, but lets the box be empty while typing
export default function QuestionCountInput({ value, onChange, ...props }) {
  function handleChange(e) {
    const count = parseInt(e.target.value);
    onChange(
      Number.isNaN(count) ? "" : Math.min(MAX_QUESTIONS, Math.max(1, count))
    );
  }

  return (
    <Input
      type="number"
      min="1"
      max={MAX_QUESTIONS}
      value={value}
      onChange={handleChange}
      {...props}
    />
  );
}
