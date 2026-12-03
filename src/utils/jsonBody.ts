/** Only ordinary JSON object bodies can represent API command payloads. */
export function isJsonObject(value: unknown): value is Record<string, unknown> {
  try {
    return value !== null
      && typeof value === 'object'
      && !Array.isArray(value)
      && Object.getPrototypeOf(value) === Object.prototype;
  } catch {
    // Proxy reflection traps are untrusted input; reject rather than leaking an exception.
    return false;
  }
}
