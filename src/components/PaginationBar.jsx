import React from "react";

function getPaginationItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ];
}

export function PaginationBar({ page, pageCount, onPage }) {
  if (pageCount <= 1) return null;

  const paginationItems = getPaginationItems(page, pageCount);

  return (
    <nav
      aria-label="Pagination"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        marginTop: "24px",
        flexWrap: "wrap",
      }}
    >
      {/* Previous Button */}
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        style={{
          padding: "8px 14px",
          borderRadius: "999px",
          border: "none",
          backgroundColor: "#efe9dc",
          color: page === 1 ? "#a59e91" : "#1c1b18",
          cursor: page === 1 ? "not-allowed" : "pointer",
          fontWeight: 500,
          fontSize: "14px",
        }}
      >
        Previous
      </button>

      {/* Page Numbers & Ellipses */}
      {paginationItems.map((item, index) => {
        if (item === "...") {
          return (
            <span
              key={`dots-${index}`}
              style={{
                padding: "0 6px",
                color: "#8c8577",
                fontWeight: 600,
                fontSize: "14px",
                userSelect: "none",
              }}
            >
              ...
            </span>
          );
        }

        const isActive = item === page;

        return (
          <button
            key={item}
            type="button"
            onClick={() => onPage(item)}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "none",
              backgroundColor: isActive ? "#1b4d3e" : "#efe9dc",
              color: isActive ? "#faf7f0" : "#1c1b18",
              fontWeight: isActive ? 700 : 500,
              fontSize: "14px",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {item}
          </button>
        );
      })}

      {/* Next Button */}
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onPage(page + 1)}
        style={{
          padding: "8px 14px",
          borderRadius: "999px",
          border: "none",
          backgroundColor: "#efe9dc",
          color: page === pageCount ? "#a59e91" : "#1c1b18",
          cursor: page === pageCount ? "not-allowed" : "pointer",
          fontWeight: 500,
          fontSize: "14px",
        }}
      >
        Next
      </button>
    </nav>
  );
}