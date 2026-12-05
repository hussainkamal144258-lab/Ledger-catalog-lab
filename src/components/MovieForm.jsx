import { useState } from "react";

const EMPTY_FORM = {
  title: "",
  year: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError }) {
  const [draft, setDraft] = useState(EMPTY_FORM);

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = draft.title.trim();
    if (!title) {
      setError?.("Title is required.");
      return;
    }

    const rawRating = draft.rating.trim();
    let parsedRating = "—";
    if (rawRating !== "") {
      const numericRating = Number(rawRating);
      if (Number.isNaN(numericRating)) {
        setError?.("Rating must be a valid number.");
        return;
      }
      parsedRating = numericRating;
    }

    const posterUrl = draft.image.trim();
    const genres = draft.genres
      .split(",")
      .map((genre) => genre.trim())
      .filter(Boolean);

    const newShow = {
      id: Date.now(),
      title,
      year: draft.year.trim() || "—",
      genres,
      rating: parsedRating,
      image: posterUrl,
      imageLarge: posterUrl,
      summary: draft.summary.trim() || "No description was provided.",
      runtime: "—",
      status: "Custom",
      language: "—",
    };

    setError?.("");
    setMovies((current) => {
      const existingShows = Array.isArray(current) ? current : [];
      return [newShow, ...existingShows];
    });
    setDraft(EMPTY_FORM);
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>

      <label>
        Title
        <input
          name="title"
          value={draft.title}
          onChange={updateField}
          required
        />
      </label>

      <label>
        Year
        <input
          name="year"
          value={draft.year}
          onChange={updateField}
        />
      </label>

      <label>
        Genres
        <input
          name="genres"
          value={draft.genres}
          onChange={updateField}
          placeholder="Drama, Crime"
        />
      </label>

      <label>
        Rating
        <input
          name="rating"
          value={draft.rating}
          onChange={updateField}
          inputMode="decimal"
        />
      </label>

      <label>
        Poster URL
        <input
          name="image"
          value={draft.image}
          onChange={updateField}
        />
      </label>

      <label>
        Description
        <input
          name="summary"
          value={draft.summary}
          onChange={updateField}
        />
      </label>

      <button className="primary" type="submit">
        Add show
      </button>
    </form>
  );
}