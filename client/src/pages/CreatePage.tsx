import { useState } from "react";
import { useNoteContext } from "../context/note";
import { LoaderCircle } from "lucide-react";
import axiosClient from "../lib/axiosClient";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const [noteData, setNoteData] = useState({
    title: "",
    content: "",
  });

  const { loading, setLoading, setNotes, setIsRateLimited } = useNoteContext();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);

    if (!noteData.title.trim()) {
      toast.error("Please Provide a Title");
      setLoading(false);
      return;
    } else if (!noteData.content.trim()) {
      toast.error("Please Provide Note Content");
      setLoading(false);
      return;
    }

    try {
      const res = await axiosClient.post("/", noteData);
      if (res.data.success) {
        toast.success(res.data.message);
        setNotes((prev) => [...prev, res.data.note]);
        setNoteData({
          title: "",
          content: "",
        });
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error(error.response?.data?.message || "Failed to create note");
        }
      } else {
        toast.error("Unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl w-full px-4 py-8 space-y-6">
        <input
          type="text"
          value={noteData.title}
          onChange={(e) => setNoteData({ ...noteData, title: e.target.value })}
          placeholder="Enter Title..."
          className="w-full border-none outline-none text-3xl md:text-5xl text-gray-800 font-semibold pr-6 py-3"
        />

        <div className="relative mt-2">
          <textarea
            name="content"
            id="content"
            className="h-[300px] w-full p-6 border border-gray-300 outline-0 rounded-lg shadow-md"
            placeholder="Enter Note Content..."
            value={noteData.content}
            onChange={(e) =>
              setNoteData({ ...noteData, content: e.target.value })
            }
          ></textarea>
        </div>
        <button
          disabled={loading}
          type="submit"
          onClick={handleSubmit}
          className="outline-0 cursor-pointer px-8 py-2.5 rounded-lg text-white bg-orange-600 flex
          items-center justify-center ml-auto hover:bg-orange-700 hover:transform hover:scale-105 transition-all
          duration-300 ease-in-out disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {loading ? (
            <LoaderCircle size={24} className="animate-spin" />
          ) : (
            "Create"
          )}
        </button>
      </div>
    </div>
  );
};

export default CreatePage;
