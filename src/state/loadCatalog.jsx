const TVMAZE_URL = "https://api.tvmaze.com/shows";

function cleanHtml(html = "") {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[^;]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function loadCatalog(limit = 100) {
  const res = await fetch(TVMAZE_URL);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = await res.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid shows data");
    
  }

  return data.slice(0, limit).map((show) => {
    const full = cleanHtml(show.summary) || "No description available.";
    const mediumImg = show.image?.medium || show.image?.original || "";
    const largeImg = show.image?.original || show.image?.medium || "";

    return {
      id: show.id,
      title: show.name,
      name: show.name,
      image: mediumImg,
      imageLarge: largeImg,
      poster: mediumImg,
      summary: full,
      year: show.premiered ? show.premiered.slice(0, 4) : "—",
      genres: Array.isArray(show.genres) ? show.genres : [],
      rating: show.rating?.average ?? "—",
      runtime: show.runtime ? `${show.runtime} min` : "—",
      status: show.status || "—",
      language: show.language || "—",
    };
  });
}