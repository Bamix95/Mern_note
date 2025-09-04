import { createContext, useContext } from "react";
import type { NoteContextProps } from "./types";

export const noteContext = createContext<NoteContextProps | null>(null)


export const useNoteContext = () => {
  const context = useContext(noteContext)

  if (!context) {
    throw new Error("No Context Provided");

  }

  return context
}