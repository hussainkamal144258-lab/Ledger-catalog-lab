import { useEffect, useState } from "react";

export function EditDialog({ movie, onClose, setMovies, setError }) {
  const [draft, setDraft] = useState({ title: "", rating: "", summary: "" });

  useEffect(() => {
    if (!movie) return;
    setDraft({
      title: movie.title || "",
      rating: movie.rating === "—" || movie.rating == null ? "" : String(movie.rating),
      summary: movie.summary || "",
    });
  }, [movie]);

  if (!movie) return null;

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  function saveMovie(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError?.("Title is required.");
      return;
    }

    const nextRating = draft.rating.trim() === "" ? "—" : Number(draft.rating);
    if (nextRating !== "—" && Number.isNaN(nextRating)) {
      setError?.("Rating must be a valid number.");
      return;
    }

    setError?.("");
    setMovies((current) => {
      if (!Array.isArray(current)) return current;
      return current.map((item) =>
        item.id === movie.id
          ? {
              ...item,
              title,
              rating: nextRating,
              summary: draft.summary.trim(),
            }
          : item
      );
    });
    onClose?.();
  }

  return (
    <div className="dialog-back" role="presentation" onClick={onClose}>
      <form
        className="dialog"
        role="dialog"
        aria-label="Edit show"
        onClick={(event) => event.stopPropagation()}
        onSubmit={saveMovie}
      >
        <p className="eyebrow">Update</p>
        <h2>{movie.title}</h2>
        <label>
          Title
          <input name="title" value={draft.title} onChange={updateField} required />
        </label>
        <label>
          Rating
          <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
        </label>
        <label>
          Description
          <input name="summary" value={draft.summary} onChange={updateField} />
        </label>
        <div className="dialog-actions">
          <button className="primary" type="submit">
            Save
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}