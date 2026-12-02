/**
 * Resolve a file in /public against the site's base path, so images work both at the
 * domain root (local dev) and under a subfolder (GitHub Pages: /paul-trammell/).
 * Usage: asset('/images/books/x.jpg')
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
