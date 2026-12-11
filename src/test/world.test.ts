import { describe, expect, it } from "vitest";
import { advanceClock, formatClock, isFree, nearMailbox, nearSwing, WALK_SPEED } from "../components/game/world";

describe("world", () => {
  it("enables opening the mailbox only when the character is within reach", () => {
    expect(isFree(60, 50)).toBe(true);
    expect(nearMailbox(60, 50)).toBe(true);
    expect(nearMailbox(64, 47)).toBe(true);
    expect(nearMailbox(65, 47)).toBe(false);
    expect(nearMailbox(49, 62)).toBe(false);
  });
  it("uses a gentler walking speed", () => {
    expect(WALK_SPEED).toBe(9);
  });
  it("allows a continuous grassy path to the swing without opening the pond", () => {
    for (let y = 62; y >= 38; y--) expect(isFree(67, y)).toBe(true);
    for (let x = 67; x <= 77; x++) expect(isFree(x, 38)).toBe(true);
    expect(isFree(77, 50)).toBe(false);
    expect(isFree(55, 30)).toBe(false);
  });
  it("enables the swing hand only within reach", () => {
    expect(nearSwing(77, 38)).toBe(true);
    expect(nearSwing(67, 38)).toBe(false);
  });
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
