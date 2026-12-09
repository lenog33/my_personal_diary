import { useState } from "react";

const EntryForm = ({ onAddEntry, entries }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !imageUrl.trim() || !content.trim()) {
      setError("Bitte alle Felder ausfuellen!");
      return;
    }

    const alreadyExists = entries.some((entry) => entry.date === date);

    if (alreadyExists) {
      setError(
        "Für diesen Tag gibt es schon einen Eintrag. Komm morgen wieder!",
      );
      return;
    }

    setError("");

    const newEntry = {
      id: crypto.randomUUID(),
      title: title.trim(),
      date, // Kurzschreibweise fuer date: date -> moeglich wenn key und value gleich heissen
      imageUrl: imageUrl.trim(),
      content: content.trim(),
    };

    onAddEntry(newEntry);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-700">Titel</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-700">Datum</span>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-700">Bild-URL</span>
        <input
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-700">Inhalt</span>
        <textarea
          rows={5}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2"
        />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        className="rounded-lg bg-amber-500 px-4 py-2 font-semibold hover:bg-amber-400"
      >
        Speichern
      </button>
    </form>
  );
};

export default EntryForm;
