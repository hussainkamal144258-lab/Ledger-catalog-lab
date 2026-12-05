function buildCatalogSummary(shows = [], state = {}) {
  if (!Array.isArray(shows) || shows.length === 0) {
    return "No shows are currently loaded in the catalog state.";
  }

  const genreCounts = {};
  for (const show of shows) {
    if (Array.isArray(show.genres)) {
      for (const g of show.genres) {
        genreCounts[g] = (genreCounts[g] || 0) + 1;
      }
    }
  }

  const byRating = [...shows]
    .filter(
      (s) =>
        typeof s.rating?.average === "number" || typeof s.rating === "number"
    )
    .sort((a, b) => {
      const rA = typeof a.rating === "number" ? a.rating : a.rating.average;
      const rB = typeof b.rating === "number" ? b.rating : b.rating.average;
      return rB - rA;
    });

  const byNewest = [...shows].sort((a, b) => {
    const yA = Number(String(a.premiered || a.year || "").slice(0, 4)) || 0;
    const yB = Number(String(b.premiered || b.year || "").slice(0, 4)) || 0;
    return yB - yA;
  });

  const compactList = shows.slice(0, 80).map((s) => ({
    id: s.id,
    title: s.title || s.name,
    year: s.year || String(s.premiered || "").slice(0, 4) || "N/A",
    genres: Array.isArray(s.genres) ? s.genres : [],
    rating:
      typeof s.rating === "number" ? s.rating : (s.rating?.average ?? "N/A"),
    status: s.status || "N/A",
    language: s.language || "N/A",
  }));

  return JSON.stringify({
    totalLoadedShows: shows.length,
    activeGenreFilter: state.selectedGenre || "All",
    activeSort: state.sortBy || "Default",
    genreCounts,
    topRatedPreview: byRating.slice(0, 5).map((s) => ({
      title: s.title || s.name,
      rating: typeof s.rating === "number" ? s.rating : s.rating.average,
    })),
    newestPreview: byNewest.slice(0, 5).map((s) => ({
      title: s.title || s.name,
      year: s.year || String(s.premiered || "").slice(0, 4) || "N/A",
    })),
    shows: compactList,
  });
}

export async function askClaudeChat(messagesHistory, catalogData = {}) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error(
      "VITE_ANTHROPIC_API_KEY was not found. Make sure .env is in the project root and restart npm run dev."
    );
  }

  const catalogSnapshot = buildCatalogSummary(catalogData.shows, catalogData);

  const systemPrompt = `You are Marquee AI, the intelligent guide and concierge inside the Show Catalog React app.
- Creator & developer: Built and debugged by Hussein he has 19years old , a skilled React developer known for clean component architecture, interactive UIs, and strong frontend debugging. When asked about Hussein or who built/debugged the app, highlight Hussein's React skills clearly and professionally.
- Full catalog access: You have live data from the currently loaded catalog below. Answer questions about total count, genre counts, highest-rated shows, newest shows, ratings, years, and specific titles directly from this data. If a field isn't present on an item, say so honestly rather than inventing numbers.
- Live Catalog Snapshot:
${catalogSnapshot}`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-5-5",
      max_tokens: 600,
      system: systemPrompt,
      messages: messagesHistory,
    }),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    const apiMessage = errBody?.error?.message;
    throw new Error(
      apiMessage
        ? `Claude API (${response.status}): ${apiMessage}`
        : `Claude API request failed (status ${response.status}).`
    );
  }

  const data = await response.json();
  const textBlock = Array.isArray(data.content)
    ? data.content.find(
        (item) => item.type === "text" && typeof item.text === "string"
      )
    : null;

  return textBlock?.text?.trim() || "No response received.";
}

export async function askClaudeAboutShow(show, userQuestion = "") {
  const prompt = userQuestion
    ? `You are a film expert. The show is: ${show.title || show.name}. Genres: ${
        Array.isArray(show.genres) ? show.genres.join(", ") : "N/A"
      }. User question: ${userQuestion}`
    : `You are a film expert. Provide two short points about "${show.title || show.name}": 1. Target audience. 2. A key reason to watch. Summary: ${show.summary || "N/A"}`;

  return askClaudeChat([{ role: "user", content: prompt }], { shows: [show] });
}