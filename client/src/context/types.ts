import type { Dispatch, SetStateAction } from "react";

export type Note = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
};

export type NoteContextProps = {
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  notes: Note[];
  setNotes: Dispatch<SetStateAction<Note[]>>;
  isRateLimited: boolean;
  setIsRateLimited: Dispatch<SetStateAction<boolean>>;
  fetchAllNotes: () => Promise<void>
};
