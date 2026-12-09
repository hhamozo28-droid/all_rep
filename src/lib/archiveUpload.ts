/**
 * Upload a file to Internet Archive via its S3-like endpoint.
 * Credentials stay on the server: ARCHIVE_ACCESS_KEY_ID / ARCHIVE_SECRET_ACCESS_KEY.
 */
export function isArchiveConfigured(): boolean {
  return Boolean(process.env.ARCHIVE_ACCESS_KEY_ID && process.env.ARCHIVE_SECRET_ACCESS_KEY);
}

export async function uploadToArchive(
  item: string,
  key: string,
  data: Buffer,
  contentType: string,
): Promise<{ url: string }> {
  const accessKey = process.env.ARCHIVE_ACCESS_KEY_ID;
  const secret = process.env.ARCHIVE_SECRET_ACCESS_KEY;
  if (!accessKey || !secret) throw new Error("archive-not-configured");

  const safeKey = key.split("/").map(encodeURIComponent).join("/");
  const url = `https://s3.us.archive.org/${encodeURIComponent(item)}/${safeKey}`;

  const response = await fetch(url, {
    method: "PUT",
    headers: {
      authorization: `LOW ${accessKey}:${secret}`,
      "x-archive-auto-make-bucket": "1",
      "x-archive-queue-derive": "0",
      "x-archive-meta-mediatype": "texts",
      "x-archive-meta-collection": "opensource",
      "x-archive-meta-title": item,
      "Content-Type": contentType,
    },
    body: new Uint8Array(data),
  });

  if (!response.ok) {
    throw new Error(`archive-upload-failed:${response.status}`);
  }
  return { url: `https://archive.org/download/${item}/${key}` };
}
