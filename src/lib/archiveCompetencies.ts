/** Reserved archive.org slot for vocational competencies & training programs. */

export const COMPETENCIES_ARCHIVE_ITEM =
  process.env.ARCHIVE_COMPETENCIES_ITEM || "dordoc-competencies";

export const COMPETENCIES_ARCHIVE_BASE =
  process.env.ARCHIVE_COMPETENCIES_BASE ||
  `https://archive.org/download/${COMPETENCIES_ARCHIVE_ITEM}`;

/** Where generated or directly uploaded competency files will live later. */
export function competenciesArchivePath(code: string, fileName: string): string {
  const safeCode = code.trim().replace(/\s+/g, "").toUpperCase() || "GENERAL";
  const safeName = fileName.replace(/\\/g, "/").split("/").pop() || "file";
  return `competencies/${safeCode}/${encodeURIComponent(safeName)}`;
}

/** Full future public URL for a competency file. */
export function competenciesArchiveUrl(code: string, fileName: string): string {
  return `${COMPETENCIES_ARCHIVE_BASE}/${competenciesArchivePath(code, fileName)}`;
}
