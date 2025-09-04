import express from "express";
import {
  getAllNotes,
  createNote,
  getSingleNote,
  editNote,
  deleteNote,
} from "../controllers/note.controller.js";

const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNote);
router.get("/:id", getSingleNote);
router.put("/:id", editNote);
router.delete("/:id", deleteNote);

export default router;
