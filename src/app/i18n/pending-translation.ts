/** Marks a zh-TW table that still holds English text. Removed when the translations land. */
export function pendingTranslation<T>(english: T): T {
  return english;
}
