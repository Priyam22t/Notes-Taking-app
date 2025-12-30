import React, { useContext, useState } from "react";
import { NoteContext } from "../context/NoteContext";
import { useNavigate } from "react-router-dom";

function Noteform() {
  const { createNote } = useContext(NoteContext);
  const [note, setNote] = useState({ title: "", content: "" });
  const navigate = useNavigate();

  // 🔹 FIXED: async + await
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!note.title || !note.content) return;

    await createNote(note); // ✅ wait for state update
    setNote({ title: "", content: "" });

    navigate("/"); // ✅ go to Home page
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-gray-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-center text-blue-400 mb-6">
        Create a New Note
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Enter title..."
          value={note.title}
          onChange={(e) =>
            setNote({ ...note, title: e.target.value })
          }
          className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
        />

        <textarea
          placeholder="Write your note here..."
          rows="5"
          value={note.content}
          onChange={(e) =>
            setNote({ ...note, content: e.target.value })
          }
          className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
        >
          Add Note
        </button>
      </form>
    </div>
  );
}

export default Noteform;
