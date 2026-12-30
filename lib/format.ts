/** Formats a number with at least two digits: 3 becomes "03". */
export function pad(value: number): string {
  return String(value).padStart(2, "0");
}
