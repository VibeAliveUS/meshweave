/** Resolve a public file against the HTML page, not the JS bundle. */
export function publicUrl(path: string): string {
  const rel = path.replace(/^\//, "");
  if (typeof document !== "undefined" && document.baseURI) {
    return new URL(rel, document.baseURI).href;
  }
  return `/${rel}`;
}
