import { Route, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import { useNoteContext } from "./context/note";

const App = () => {
  const { fetchAllNotes } = useNoteContext();

  useEffect(() => {
    fetchAllNotes();
  }, []);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/note/:id" element={<NoteDetailPage />} />
      </Routes>
      <Toaster containerStyle={{ fontSize: "14px" }} />
    </div>
  );
};

export default App;
