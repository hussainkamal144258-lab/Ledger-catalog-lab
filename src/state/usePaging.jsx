import { useEffect, useState } from "react";
import { PAGE_SIZE } from "../content/pageSize";

export function usePaging(items) {
  const [page, setPage] = useState(1);
  const list = Array.isArray(items) ? items : [];
  const size = Number(PAGE_SIZE) || 10;
  const pageCount = Math.max(1, Math.ceil(list.length / size));

  useEffect(() => {
    setPage(1);
  }, [list.length]);

  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * size;
  const rows = list.slice(start, start + size);

  return { page: safePage, setPage, pageCount, rows };
}
