import { MovieRow } from "./MovieRow";
import { TableHead } from "./TableHead";

export function CatalogTable({ rows, onEdit, onOpen }) {
  const list = Array.isArray(rows) ? rows : [];

  return (
    <div className="table-wrap">
      <table>
        <TableHead />
        <tbody>
          {list.map((row, index) => (
            <MovieRow
              key={row?.id ?? index}
              movie={row}
              onEdit={onEdit}
              onOpen={onOpen}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}