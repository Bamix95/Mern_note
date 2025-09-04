import { useState, ReactNode } from "react";
import { noteContext } from "./note";
import type { Note, NoteContextProps } from "./types";
import axiosClient from "../lib/axiosClient";
import axios from "axios";
import toast from "react-hot-toast";

type Props = {
  children: ReactNode;
};

const NoteProvider = ({ children }: Props) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isRateLimited, setIsRateLimited] = useState<boolean>(false);

  const fetchAllNotes = async () => {
    setLoading(true);
    try {
      const res = await axiosClient.get("/");

      if (res.data.success) {
        setNotes(res.data.notes);
        setIsRateLimited(false);
      }
    } catch (error) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error(error.response?.data?.message || "Failed to load notes");
        }
      } else {
        toast.error("Unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const value: NoteContextProps = {
    loading,
    setLoading,
    notes,
    setNotes,
    isRateLimited,
    setIsRateLimited,
    fetchAllNotes,
  };

  return <noteContext.Provider value={value}>{children}</noteContext.Provider>;
};

export default NoteProvider;
