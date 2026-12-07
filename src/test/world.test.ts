import { describe, expect, it } from "vitest";
import { advanceClock, formatClock, isFree } from "../components/game/world";

describe("world", () => {
  it("starts at Qui, 24 16:20", () => {
    expect(formatClock({ min: 980, day: 4, date: 24 })).toEqual({ time: "16:20", date: "Qui, 24" });
  });
  it("rolls to the next day at midnight", () => {
    expect(formatClock(advanceClock({ min: 1439, day: 4, date: 24 }, 1))).toEqual({ time: "00:00", date: "Sex, 25" });
  });
  it("blocks the river but not the bridge", () => {
    expect(isFree(30, 90)).toBe(false);
    expect(isFree(48.5, 90)).toBe(true);
  });
});
