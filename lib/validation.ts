export const MAX_TITLE_LENGTH = 200;

/**
 * Trims the raw input and returns the normalized title, or an empty
 * string if the trimmed result is empty.
 */
export function normalizeTitle(rawTitle: string): string {
  return rawTitle.trim();
}

/**
 * True when the raw input is empty or contains only whitespace.
 */
export function isTitleEmpty(rawTitle: string): boolean {
  return normalizeTitle(rawTitle).length === 0;
}

/**
 * True when the trimmed title exceeds MAX_TITLE_LENGTH.
 * A title exactly at MAX_TITLE_LENGTH is valid.
 */
export function isTitleTooLong(rawTitle: string): boolean {
  return normalizeTitle(rawTitle).length >= MAX_TITLE_LENGTH;
}

/**
 * True when the trimmed title is non-empty and within the length limit.
 */
export function isTitleValid(rawTitle: string): boolean {
  return !isTitleEmpty(rawTitle) && !isTitleTooLong(rawTitle);
}
