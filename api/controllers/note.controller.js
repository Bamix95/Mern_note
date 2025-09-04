import Notes from "../models/note.model.js";

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Notes.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, notes });
  } catch (error) {
    console.log("Get all notes error", error);

    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ success: false, message: "All Fields are required" });
    }
    const newNote = await Notes.create({
      title,
      content,
    });

    return res.status(201).json({
      success: true,
      message: "Note created successfully",
      note: newNote,
    });
  } catch (error) {
    console.log("Create note error", error);

    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const getSingleNote = async (req, res) => {
  try {
    const note = await Notes.findById(req.params.id);

    if (!note) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    res.status(200).json({ success: true, note });
  } catch (error) {
    console.error("Find single note error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const editNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const updates = {};
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update",
      });
    }

    const noteToEdit = await Notes.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!noteToEdit) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note: noteToEdit,
    });
  } catch (error) {
    console.error("Edit note error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Notes.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }
    return res
      .status(200)
      .json({ success: true, message: "Note deleted successfully" });
  } catch (error) {
    console.error("Delete note error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
