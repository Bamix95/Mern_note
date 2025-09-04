import type { Note } from "../context/types";

export interface ValidationErrors {
  title?: string;
  content?: string;
}

export const validateNote = (noteData: Partial<Note>): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (!noteData.title?.trim()) {
    errors.title = "Title is required";
  } else if (noteData.title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters";
  } else if (noteData.title.trim().length > 100) {
    errors.title = "Title must be less than 100 characters";
  }

  if (!noteData.content?.trim()) {
    errors.content = "Content is required";
  } else if (noteData.content.trim().length < 5) {
    errors.content = "Content must be at least 5 characters";
  }

  return errors;
};
