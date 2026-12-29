import { countLabel } from "../utils/questions";
import ShowBanner from "./ShowBanner";
import Tag from "./Tag";

// The top of a written show's page: its details, with the buttons as children
export default function ShowSummary({
  kicker,
  show,
  questions,
  isRevealing,
  children,
}) {
  const { title, description, gameType, isPrivate } = show;
  const totalPoints = questions.reduce((sum, { points }) => sum + points, 0);

  return (
    <ShowBanner
      kicker={kicker}
      title={title}
      description={description}
      isRevealing={isRevealing}
      footer={
        <div className="mt-1 flex flex-wrap gap-2">
          <Tag className="uppercase">{gameType}</Tag>
          <Tag tone="quiet">{isPrivate ? "Private" : "Public"}</Tag>
          <Tag tone="quiet">
            {countLabel(questions.length)} · {totalPoints} points
          </Tag>
        </div>
      }
    >
      {children}
    </ShowBanner>
  );
}
