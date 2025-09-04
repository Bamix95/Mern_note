import { LoaderCircle } from "lucide-react";
import { useNoteContext } from "../context/note";
import NoteCard from "./NoteCard";
import NotesNotFound from "./NotesNotFound";

const Home = () => {
  const { loading, notes, isRateLimited } = useNoteContext();

  return (
    <div className="max-w-7xl w-full mx-auto p-4 mt-6">
      {loading && (
        <div className="h-[calc(100vh-64px)] flex items-center justify-center">
          <LoaderCircle size={42} className="animate-spin" />
        </div>
      )}

      {notes.length === 0 && !isRateLimited && <NotesNotFound />}

      {notes.length > 0 && !isRateLimited && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => {
            return <NoteCard key={note._id} note={note} />;
          })}
        </div>
      )}
    </div>
  );
};

export default Home;
