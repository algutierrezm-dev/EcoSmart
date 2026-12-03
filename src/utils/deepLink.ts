export function extractBinId(url: string): string | null {
  return url.split('/').pop() ?? null;
}