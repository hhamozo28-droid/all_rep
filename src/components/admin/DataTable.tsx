"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n";

export type DataTableColumn<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  /** Extra classes applied to both the header cell and body cells. */
  className?: string;
  /** Extra classes applied to the header cell only. */
  headClassName?: string;
  /** Native tooltip text for the cell. */
  title?: (row: T) => string | undefined;
};

type Props<T> = {
  rows: T[];
  columns: DataTableColumn<T>[];
  rowKey: (row: T) => string;
  /** Rows rendered per page. Defaults to 50. */
  pageSize?: number;
  /** Max height of the scroll container in px. Defaults to 520. */
  maxHeight?: number;
  /** Min width of the table in px so columns do not crush on narrow screens. */
  minWidth?: number;
  emptyLabel?: ReactNode;
  onRowClick?: (row: T) => void;
  isRowSelected?: (row: T) => boolean;
  rowClassName?: (row: T) => string;
};

/**
 * Fixed-height, sticky-header, paginated table used across the admin UI.
 *
 * All rows are fetched once from the server (the payloads are small) and the
 * component renders only the current page, which keeps scrolling smooth even
 * for ~1000 rows. Long cell values are truncated with an ellipsis and expose
 * the full text through a native `title` tooltip.
 */
export default function DataTable<T>({
  rows,
  columns,
  rowKey,
  pageSize = 50,
  maxHeight = 520,
  minWidth,
  emptyLabel,
  onRowClick,
  isRowSelected,
  rowClassName,
}: Props<T>) {
  const { t } = useI18n();
  const [page, setPage] = useState(1);

  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // Clamp instead of resetting in an effect so a filter change that keeps the
  // same row count can never leave the user on a non-existent page.
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageRows = useMemo(
    () => rows.slice(start, start + pageSize),
    [rows, start, pageSize],
  );

  useEffect(() => {
    setPage(1);
  }, [rows.length]);

  return (
    <div className="mt-3">
      <div
        className="overflow-auto rounded-lg border border-line bg-white"
        style={{ maxHeight }}
      >
        <table className="w-full table-auto text-sm" style={minWidth ? { minWidth } : undefined}>
          <thead className="sticky top-0 z-10 bg-paper text-soft shadow-[0_1px_0_0_var(--color-line)]">
            <tr className="text-center text-xs font-semibold">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-2 py-2 font-medium ${column.className ?? ""} ${column.headClassName ?? ""}`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => {
              const selected = isRowSelected?.(row) ?? false;
              return (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`border-t border-line ${
                    onRowClick ? "cursor-pointer" : ""
                  } ${
                    selected
                      ? "bg-primary-soft font-medium"
                      : "odd:bg-paper/40 even:bg-white hover:bg-primary-soft"
                  } ${rowClassName?.(row) ?? ""}`}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      title={column.title?.(row)}
                      className={`overflow-hidden text-ellipsis whitespace-nowrap px-2 py-2 ${column.className ?? ""}`}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {total === 0 && emptyLabel ? (
          <p className="px-3 py-3 text-sm text-soft">{emptyLabel}</p>
        ) : null}
      </div>

      {total > pageSize ? (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-soft">
          <span dir="ltr">
            {t("tablePage")} {currentPage} {t("tableOf")} {totalPages} · {total} {t("tableRows")}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage(Math.max(1, currentPage - 1))}
              disabled={currentPage <= 1}
              className="rounded-md border border-line bg-white px-2.5 py-1 font-semibold text-ink disabled:opacity-40"
            >
              {t("tablePrev")}
            </button>
            <button
              type="button"
              onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage >= totalPages}
              className="rounded-md border border-line bg-white px-2.5 py-1 font-semibold text-ink disabled:opacity-40"
            >
              {t("tableNext")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}