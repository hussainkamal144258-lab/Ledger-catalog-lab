import { Poster } from "./Poster";
import { AiShowAssistant } from "./AiShowAssistant";

export function MovieDetail({ movie, onClose }) {
  if (!movie) return null;

  const genresText = Array.isArray(movie.genres) && movie.genres.length > 0
    ? movie.genres.join(", ")
    : "No genres";
  const ratingText = movie.rating ?? "—";

  return (
    <article className="detail">
      <Poster src={movie.imageLarge || movie.image || ""} title={movie.title || ""} />
      <div>
        <p className="eyebrow">Full record</p>
        <h2>{movie.title}</h2>
        <p className="quiet">
          {movie.year || "—"} · {movie.runtime || "—"} · {movie.status || "—"} · {movie.language || "—"}
        </p>
        <p className="quiet">
          {genresText} · Rating {ratingText}
        </p>
        <p className="full-summary">{movie.summary || "No description was provided."}</p>
        
        
        <AiAssistant show={movie} />

        <button type="button" className="step" onClick={onClose}>
          Close
        </button>
      </div>
    </article>
  );
}