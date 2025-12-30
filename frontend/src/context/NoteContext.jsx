import { createContext, useEffect, useState } from "react";
import BACKEND_URL from "../api/url";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Optional: fetch notes from backend (can be disabled)
  const getNotes = async () => {
    setLoading(true);
    try {
      const response = await BACKEND_URL.get(
        "/api/v1/noteapp/get-notes"
      );
      setNotes(response.data);
    } catch (error) {
      console.error("Fetch failed, using frontend state", error);
    } finally {
      setLoading(false);
    }
  };

  // Uncomment if you want backend sync on load
  // useEffect(() => {
  //   getNotes();
  // }, []);

  // ✅ CREATE NOTE (frontend-first)
  const createNote = async (note) => {
    const tempNote = {
      ...note,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    // UI updates immediately
    setNotes((prevNotes) => [tempNote, ...prevNotes]);

    // Backend optional
    try {
      await BACKEND_URL.post(
        "/api/v1/noteapp/create-note",
        note
      );
    } catch (error) {
      console.error("Create failed (UI kept)", error);
    }
  };

  // ✅ UPDATE NOTE (frontend-first)
  const updateNote = async (id, updatedData) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note._id === id ? { ...note, ...updatedData } : note
      )
    );

    try {
      await BACKEND_URL.put(
        `/api/v1/noteapp/update-note/${id}`,
        updatedData
      );
    } catch (error) {
      console.error("Update failed (UI kept)", error);
    }
  };

  // ✅ DELETE NOTE (frontend-first)
  const deleteNote = async (id) => {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note._id !== id)
    );

    try {
      await BACKEND_URL.delete(
        `/api/v1/noteapp/delete-note/${id}`
      );
    } catch (error) {
      console.error("Delete failed (UI kept)", error);
    }
  };

  return (
    <NoteContext.Provider
      value={{
        notes,
        loading,
        createNote,
        updateNote,
        deleteNote,
      }}
    >
      {children}
    </NoteContext.Provider>
  );
};
