import JoinPanel from "../components/JoinPanel";
import Marquee from "../components/Marquee";

function Join() {
  return (
    <div className="flex flex-1 items-center justify-center px-3 py-6">
      <Marquee
        bulbs={14}
        className="flex w-full max-w-lg flex-col gap-7 p-5 md:p-7"
      >
        <JoinPanel as="h1" />
      </Marquee>
    </div>
  );
}

export default Join;
