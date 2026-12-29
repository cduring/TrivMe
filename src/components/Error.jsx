import Button from "./Button";
import NoticePanel from "./NoticePanel";

function Error({ message = "Something went wrong!" }) {
  return (
    <NoticePanel
      kicker="Technical difficulties"
      title={message}
      actions={<Button to="/">Return to Home</Button>}
    >
      We've lost the picture. Head back and try again.
    </NoticePanel>
  );
}

export default Error;
