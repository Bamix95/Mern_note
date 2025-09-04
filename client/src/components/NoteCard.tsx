import { Link } from "react-router-dom";
import type { Note } from "../context/types";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { formatDate } from "../utils/formatDate";
import axiosClient from "../lib/axiosClient";
import toast from "react-hot-toast";
import { useNoteContext } from "../context/note";

interface NoteCardProps {
  note: Note;
}

const NoteCard = ({ note }: NoteCardProps) => {
  const { setLoading, loading, notes, setNotes } = useNoteContext();

  const handleDelete = async (
    id: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!window.confirm("Are you sure you want to delete this note?")) return;

    setLoading(true);

    try {
      const res = await axiosClient.delete(`/${id}`);

      if (res.data.success) {
        toast.success(res.data.message);
        const updatedNotes = notes.filter((n) => n._id !== id);
        setNotes(updatedNotes);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error deleting note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link
      to={`/note/${note._id}`}
      className="bg-neutral-50 hover:shadow-lg transition-all duration-200
      border-t-4 border-orange-700 rounded-lg px-4 py-4"
    >
      <div>
        <h3 className="font-semibold text-gray-900 text-xl">{note.title}</h3>
        <p className="mt-8 text-base line-clamp-2">{note.content}</p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-sm font-semibold text-gray-600">
            {formatDate(note.createdAt)}
          </span>
          <div className="flex items-center gap-3">
            <button className="cursor-pointer p-1 rounded-full hover:bg-orange-200 transition duration-200">
              <PenSquareIcon className="size-4" />
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={(e) => handleDelete(note._id, e)}
              className="cursor-pointer p-1 rounded-full hover:bg-red-200 transition duration-200 
              disabled:cursor-not-allowed"
            >
              <Trash2Icon className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
