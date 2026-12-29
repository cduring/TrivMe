import Button from "../components/Button";
import NoticePanel from "../components/NoticePanel";

function PageNotFound() {
  return (
    <NoticePanel
      kicker="Wrong channel"
      title="There's no show here."
      actions={
        <>
          <Button size="lg" to="/">
            Back to home
          </Button>
          <Button variant="outline" size="lg" to="/join">
            Join a game
          </Button>
        </>
      }
    >
      This page doesn't exist. Check the address, or head back to the studio.
    </NoticePanel>
  );
}

export default PageNotFound;
