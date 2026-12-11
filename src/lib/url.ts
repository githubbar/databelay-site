// Prefix an internal path with the site's base path, so links work both on
// the GitHub Pages preview (/databelay-site/...) and on the custom domain (/...).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}${path === '/' ? '/' : path}`;

// Strip the base path from a pathname, for comparing against nav hrefs.
export const unbase = (pathname: string) =>
  (pathname.startsWith(base) ? pathname.slice(base.length) : pathname).replace(/\/$/, '') || '/';
