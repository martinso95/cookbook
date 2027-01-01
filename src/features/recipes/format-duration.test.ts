import { expect, test } from "vitest";
import { formatDuration } from "./format-duration";

test.each([
  [1, "1 min"],
  [59, "59 min"],
  [60, "1 h"],
  [61, "1 h 1 min"],
  [210, "3 h 30 min"],
  [240, "4 h"],
  [1500, "25 h"],
])("formats %i minutes as %s", (totalMinutes, expected) => {
  expect(formatDuration(totalMinutes)).toBe(expected);
});
