const { describe, test, expect } = require("@jest/globals");

function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && aEnd > bStart;
}

describe("overlap logic", () => {
  test("back-to-back is NOT overlap", () => {
    expect(overlaps("2026-01-25 09:00:00", "2026-01-25 09:30:00", "2026-01-25 09:30:00", "2026-01-25 10:00:00")).toBe(false);
  });

  test("partial overlap is overlap", () => {
    expect(overlaps("2026-01-25 09:00:00", "2026-01-25 09:30:00", "2026-01-25 09:15:00", "2026-01-25 09:45:00")).toBe(true);
  });
});
