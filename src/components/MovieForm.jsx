import { useState } from "react";

const EMPTY = {
  title: "",
  year: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError }) {
  const [draft, setDraft] = useState(EMPTY);

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function addMovie(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError?.("Title is required.");
      return;
    }

    const parsedRating = draft.rating.trim() === "" ? "—" : Number(draft.rating);
    if (parsedRating !== "—" && Number.isNaN(parsedRating)) {
      setError?.("Rating must be a valid number.");
      return;
    }

    const newShow = {
      id: Date.now(),
      title,
      year: draft.year.trim() || "—",
      genres: draft.genres
        .split(",")
        .map((g) => g.trim())
        .filter(Boolean),
      rating: parsedRating,
      image: draft.image.trim(),
      imageLarge: draft.image.trim(),
      summary: draft.summary.trim() || "No description was provided.",
      runtime: "—",
      status: "Custom",
      language: "—",
    };

    setError?.("");
    setMovies((current) => {
      const base = Array.isArray(current) ? current : [];
      return [newShow, ...base];
    });
    setDraft(EMPTY);
  }

  return (
    <form className="panel" onSubmit={addMovie}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>
      <label>
        Title
        <input name="title" value={draft.title} onChange={updateField} required />
      </label>
      <label>
        Year
        <input name="year" value={draft.year} onChange={updateField} />
      </label>
      <label>
        Genres
        <input name="genres" value={draft.genres} onChange={updateField} placeholder="Drama, Crime" />
      </label>
      <label>
        Rating
        <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
      </label>
      <label>
        Poster URL
        <input name="image" value={draft.image} onChange={updateField} />
      </label>
      <label>
        Description
        <input name="summary" value={draft.summary} onChange={updateField} />
      </label>
      <button className="primary" type="submit">
        Add show
      </button>
    </form>
  );
}