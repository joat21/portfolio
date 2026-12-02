export function publicAssetUrl(path: string): string {
  if (
    /^(?:[a-z]+:)?\/\//i.test(path) ||
    path.startsWith("data:") ||
    path.startsWith("#")
  )
    return path;
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, "")}`;
}
