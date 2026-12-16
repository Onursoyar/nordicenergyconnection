// Makes links work both on GitHub Pages (onursoyar.github.io/nordicenergyconnection/)
// and later on the real domain (www.nordicenergyconnection.com/).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const u = (path = "/") => (/^(https?:|mailto:|tel:|#)/.test(path) ? path : BASE + (path.startsWith("/") ? path : "/" + path));
