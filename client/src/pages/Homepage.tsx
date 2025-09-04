import { useNoteContext } from "../context/note";
import RateLimitedUi from "../components/RateLimitedUi";
import Home from "../components/Home";

const Homepage = () => {
  const { isRateLimited } = useNoteContext();

  return (
    <main>
      {isRateLimited && <RateLimitedUi />}

      <Home />
    </main>
  );
};

export default Homepage;
