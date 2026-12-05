/**
 * URL of a file in public/, with the site's base path in front. The site can be served
 * from a subfolder (GitHub Pages: /freelancer/), where a bare "/images/x.webp" would miss.
 */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}

/** Base path for the router, without the trailing slash ("" at the domain root). */
export const ROUTER_BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
