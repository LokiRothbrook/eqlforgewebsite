/** The live site. */
export const SITE_URL = "https://eqlforge.lokisoft.xyz";
export const REPO = "LokiRothbrook/EQLForge";
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LATEST_URL = `${RELEASES_URL}/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const POLICY_URL = `${REPO_URL}/blob/main/CODE_SIGNING_POLICY.md`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
export const KOFI_URL = "https://ko-fi.com/lokisoft";
/** Shown until the live release is read from GitHub. */
export const FALLBACK_VERSION = "1.1.0";

/** Paths under public/, with the base path for sub-folder hosting. */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

/**
 * EQL Forge in the browser: a ready-made page in public/create/ (built by
 * scripts/build-web.sh in the eqlforge project). `next dev` only finds files
 * in public/ by their full name.
 */
export const CREATE_URL = asset(process.env.NODE_ENV === "development" ? "/create/index.html" : "/create/");
