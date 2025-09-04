import { useEffect, useState, useRef } from "react";
import { useNoteContext } from "../context/note";
import { LoaderCircle, TrashIcon, AlertCircle, ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../lib/axiosClient";
import axios from "axios";
import toast from "react-hot-toast";
import type { Note } from "../context/types";
import NotFound from "../components/NotFound";
import { handleGoBack } from "../utils/handleGoBack";
import { validateNote } from "../utils/validateNote";

interface ValidationErrors {
  title?: string;
  content?: string;
}
type EditableFields = "title" | "content";

const NoteDetailPage = () => {
  const [note, setNote] = useState<Partial<Note> | null>(null);
  const [originalNote, setOriginalNote] = useState<Partial<Note> | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {}
  );
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const { setLoading, loading, setNotes, notes } = useNoteContext();
  const { id } = useParams();
  const navigate = useNavigate();
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (originalNote && note) {
      const hasChanges =
        originalNote.title !== note.title ||
        originalNote.content !== note.content;
      setHasUnsavedChanges(hasChanges);
    }
  }, [note, originalNote]);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setLoading(true);
    setNotFound(false);

    const fetchNote = async () => {
      setLoading(true);

      try {
        const res = await axiosClient.get(`/${id}`, {
          signal: abortControllerRef.current?.signal,
        });

        if (res.data.success && res.data.note) {
          setNote(res.data.note);
          setOriginalNote(res.data.note);
        } else {
          setNotFound(true);
        }
      } catch (error: unknown) {
        if (axios.isCancel(error)) {
          return;
        }

        if (axios.isAxiosError(error)) {
          if (error.response?.status === 404) {
            setNotFound(true);
          } else {
            toast.error(
              error.response?.data?.message || "Error occurred fetching note"
            );
          }
        } else {
          console.error("Unexpected error:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNote();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [id, setLoading]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this note? This action cannot be undone."
      )
    ) {
      return;
    }

    setLoading(true);

    try {
      const res = await axiosClient.delete(`/${id}`);

      if (res.data.success) {
        toast.success(res.data.message || "Note deleted successfully");
        const updatedNotes = notes.filter((n) => n._id !== id);
        setNotes(updatedNotes);
        navigate("/", { replace: true });
      } else {
        toast.error("Failed to delete note");
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Error deleting note:", error);

        toast.error(error.response?.data?.message || "Error deleting note");
      } else {
        console.error("Unexpected error deleting note:", error);
        toast.error("Something went wrong while deleting the note");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!note) return;

    const errors = validateNote(note);
    setValidationErrors(errors);

    if (Object.keys(errors).length > 0) {
      toast.error("Please fix validation errors before saving");
      return;
    }

    setLoading(true);

    try {
      const res = await axiosClient.put(`/${id}`, {
        title: note.title?.trim(),
        content: note.content?.trim(),
      });

      if (res.data.success) {
        toast.success(res.data.message || "Note updated successfully");
        setOriginalNote(note);
        setHasUnsavedChanges(false);

        const updatedNotes = notes.map((n) =>
          n._id === id ? { ...n, ...note } : n
        );
        setNotes(updatedNotes);

        navigate("/", { replace: true });
      } else {
        toast.error("Failed to update note");
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Error updating note:", error);

        toast.error(error.response?.data?.message || "Failed to update note");
      } else {
        console.error("Unexpected error updating note:", error);
        toast.error("Something went wrong while updating the note");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: EditableFields, value: string) => {
    setNote((prev) => (prev ? { ...prev, [field]: value } : null));

    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  if (loading && !note) {
    return (
      <div className="h-[calc(100vh-64px)] flex items-center justify-center">
        <LoaderCircle size={32} className="animate-spin text-orange-600" />
      </div>
    );
  }

  if (notFound) return <NotFound />;

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl w-full px-4 py-8 space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleGoBack(hasUnsavedChanges, navigate)}
            className="flex items-center gap-2 px-4 py-2 cursor-pointer text-gray-600 hover:text-gray-800 
            transition-colors"
            aria-label="Go back to notes list"
          >
            <ArrowLeft size={20} />
            Back to Notes
          </button>

          <div className="flex items-center gap-3">
            {hasUnsavedChanges && (
              <span className="text-sm text-orange-600 font-medium">
                Unsaved changes
              </span>
            )}

            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="bg-transparent border border-red-400 rounded-lg py-2 px-4 
              cursor-pointer flex items-center justify-center gap-2 text-sm text-red-400 
              hover:border-red-600 hover:text-red-600 transition-all duration-200 
              disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Delete this note"
            >
              <TrashIcon size={16} />
              Delete Note
            </button>
          </div>
        </div>

        {/* Note form */}
        <div className="space-y-6">
          {/* Title input */}
          <div className="space-y-2">
            <input
              type="text"
              value={note?.title || ""}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Enter Title..."
              className={`w-full border-none outline-none text-3xl md:text-5xl font-semibold pr-6 py-3 
                ${validationErrors.title ? "text-red-600" : "text-gray-800"}`}
              aria-label="Note title"
              aria-describedby={
                validationErrors.title ? "title-error" : undefined
              }
            />
            {validationErrors.title && (
              <p
                id="title-error"
                className="text-red-500 text-sm flex items-center gap-2"
              >
                <AlertCircle size={16} />
                {validationErrors.title}
              </p>
            )}
          </div>

          {/* Content textarea */}
          <div className="space-y-2">
            <textarea
              name="content"
              id="content"
              className={`h-[300px] w-full p-6 border rounded-lg shadow-md outline-none resize-none 
                ${
                  validationErrors.content
                    ? "border-red-300"
                    : "border-gray-300"
                } 
                focus:border-orange-400 focus:shadow-lg transition-all`}
              placeholder="Enter Note Content..."
              value={note?.content || ""}
              onChange={(e) => handleInputChange("content", e.target.value)}
              aria-label="Note content"
              aria-describedby={
                validationErrors.content ? "content-error" : undefined
              }
            />
            {validationErrors.content && (
              <p
                id="content-error"
                className="text-red-500 text-sm flex items-center gap-2"
              >
                <AlertCircle size={16} />
                {validationErrors.content}
              </p>
            )}
          </div>

          {/* Save button */}
          <div className="flex justify-end">
            <button
              disabled={loading || Object.keys(validationErrors).length > 0}
              type="submit"
              onClick={handleSubmit}
              className="outline-0 cursor-pointer px-8 py-2.5 rounded-lg text-white bg-orange-600 flex
              items-center justify-center hover:bg-orange-700 hover:transform hover:scale-105 transition-all
              duration-300 ease-in-out disabled:cursor-not-allowed disabled:bg-gray-400 text-sm
              disabled:hover:scale-100 disabled:hover:bg-gray-400"
              aria-label="Save changes to note"
            >
              {loading ? (
                <LoaderCircle size={20} className="animate-spin" />
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
