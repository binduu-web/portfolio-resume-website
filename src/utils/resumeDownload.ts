export type DownloadResult = 'success' | 'fallback' | 'error';

/**
 * Downloads the resume PDF reliably via fetch + object URL, falling back to
 * an anchor download if fetch is blocked or unavailable.
 */
export async function downloadResumePdf(
  filePath: string,
  fileName: string
): Promise<DownloadResult> {
  try {
    const response = await fetch(filePath, { method: 'GET' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const blob = await response.blob();
    if (!blob || blob.size === 0) {
      throw new Error('Empty PDF response');
    }

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = fileName;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    return 'success';
  } catch {
    try {
      const link = document.createElement('a');
      link.href = filePath;
      link.download = fileName;
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return 'fallback';
    } catch {
      return 'error';
    }
  }
}
