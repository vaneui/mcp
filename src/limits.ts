// Bounds on what a caller can send and on what the server spends on it.

/** Longest `query` search_docs accepts, in characters. */
export const MAX_QUERY_LENGTH = 500;

/** Longest `slug` or `section` get_doc and get_component_props accept, in characters. */
export const MAX_NAME_LENGTH = 200;

/**
 * How long a regex search may run, in milliseconds. A pattern that backtracks without end,
 * such as `(\w+\s?)+$X`, would otherwise hold the server's only thread, so no other call
 * would get an answer.
 */
export const REGEX_TIME_LIMIT_MS = 1000;

/** Longest part of a caller's input an error message repeats. */
const QUOTED_LENGTH = 80;

/** A caller's input for an error message: as written, or its start and `...` when it is long. */
export function quote(input: string): string {
  return input.length > QUOTED_LENGTH ? `${input.slice(0, QUOTED_LENGTH - 3)}...` : input;
}

/** Throws when `value` is longer than `max`, naming the parameter, without repeating the value. */
export function checkLength(name: string, value: string, max: number): void {
  if (value.length > max) {
    throw new Error(`\`${name}\` is ${value.length} characters long; at most ${max} are accepted.`);
  }
}
