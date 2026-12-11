/**
 * Upload a file to Internet Archive via its S3-like endpoint.
 * Credentials stay on the server: ARCHIVE_ACCESS_KEY_ID / ARCHIVE_SECRET_ACCESS_KEY.
 */
export function isArchiveConfigured(): boolean {
  return Boolean(
    process.env.ARCHIVE_ACCESS_KEY_ID && process.env.ARCHIVE_SECRET_ACCESS_KEY,
  );
}

function archiveUrl(item: string, key: string): string {
  const safeKey = key.split("/").map(encodeURIComponent).join("/");
  return `https://s3.us.archive.org/${encodeURIComponent(item)}/${safeKey}`;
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

  const response = await fetch(archiveUrl(item, key), {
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

/** Remove a previously uploaded object. Failures are reported, not thrown. */
export async function deleteFromArchive(item: string, key: string): Promise<boolean> {
  const accessKey = process.env.ARCHIVE_ACCESS_KEY_ID;
  const secret = process.env.ARCHIVE_SECRET_ACCESS_KEY;
  if (!accessKey || !secret) return false;
  try {
    const response = await fetch(archiveUrl(item, key), {
      method: "DELETE",
      headers: {
        authorization: `LOW ${accessKey}:${secret}`,
        "x-archive-cascade-delete": "1",
        "x-archive-ignore-preexisting-bucket": "1",
      },
    });
    return response.ok;
  } catch {
    return false;
  }
}
