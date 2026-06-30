import { describe, expect, it } from "vitest";
import { computeRemaining, pad2, parseEventDate } from "@/src/lib/countdown";

describe("parseEventDate", () => {
  it("parses a valid ISO-8601 datetime", () => {
    expect(parseEventDate("2025-12-26T18:30:00+07:00")).toBeInstanceOf(Date);
  });
  it("returns null for missing or invalid input", () => {
    expect(parseEventDate(undefined)).toBeNull();
    expect(parseEventDate("")).toBeNull();
    expect(parseEventDate("invalid-format")).toBeNull();
  });
});

describe("computeRemaining", () => {
  const target = new Date("2025-12-26T18:30:00+07:00");

  it("computes whole days/hours/minutes before the event (ID-39/56/57)", () => {
    const now = new Date("2025-12-24T16:30:00+07:00"); // 2d 2h 0m before
    const r = computeRemaining(now, target);
    expect(r).toMatchObject({ days: 2, hours: 2, minutes: 0, reached: false, valid: true });
  });

  it("flags reached with zeros at/after the target (ID-41)", () => {
    const r = computeRemaining(new Date("2025-12-26T18:30:00+07:00"), target);
    expect(r).toMatchObject({ days: 0, hours: 0, minutes: 0, reached: true, valid: true });
  });

  it("is invalid (no crash) when target is null (ID-60)", () => {
    expect(computeRemaining(new Date(), null)).toMatchObject({ valid: false, reached: false });
  });
});

describe("pad2", () => {
  it("zero-pads single digits (ID-40)", () => {
    expect(pad2(5)).toBe("05");
    expect(pad2(0)).toBe("00");
    expect(pad2(12)).toBe("12");
    expect(pad2(-3)).toBe("00");
  });
});
