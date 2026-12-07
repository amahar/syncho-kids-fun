/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import {
  costPerSessionFirst90Days, easternNow, first90DaySessions, nextSession, officeGroups, program, programTotal, projects,
  sessionsPerWeek, weeklyMentorHours,
} from "./academy-content";

describe("approved program rules", () => {
  test("serves ages 9–17", () => {
    expect([program.minAge, program.maxAge]).toEqual([9, 17]);
  });
  test("includes six curriculum levels", () => {
    expect(program.levelCount).toBe(6);
    expect(projects.map(p => p.level)).toEqual(["Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Level 6"]);
  });
  test("introduces AI only from level 5", () => {
    expect(program.aiStartLevel).toBe(5);
  });
  test("14 days free, then two monthly payments of $97", () => {
    expect([program.trialDays, program.installmentCount, program.installmentPrice]).toEqual([14, 2, 97]);
    expect(programTotal).toBe(194);
  });
  test("donates $25 per enrolled student", () => {
    expect(program.donationPerStudent).toBe(25);
  });
  test("junior ages 9–12 have the approved three EST sessions", () => {
    expect(officeGroups[0]).toMatchObject({ name: "Junior", minAge: 9, maxAge: 12, status: "open", sessions: [
      { day: "Tuesday", time: "5:30–7:00 PM", start: "17:30", end: "19:00" },
      { day: "Wednesday", time: "5:30–7:00 PM", start: "17:30", end: "19:00" },
      { day: "Saturday", time: "12:00–12:45 PM", start: "12:00", end: "12:45" },
    ] });
  });
  test("senior ages 13–17 are coming soon with no sessions", () => {
    expect(officeGroups[1]).toMatchObject({ name: "Senior", minAge: 13, maxAge: 17, status: "coming-soon", sessions: [] });
  });
  test("value math", () => {
    expect(sessionsPerWeek).toBe(3);
    expect(weeklyMentorHours).toBe(3.5);
    expect(first90DaySessions).toBe(36);
    expect(costPerSessionFirst90Days).toBe(5.39);
  });
});

describe("nextSession", () => {
  const junior = officeGroups[0];
  test("Monday noon → Tuesday 5:30 PM", () => {
    const r = nextSession(junior, { day: 1, minutes: 12 * 60 })!;
    expect([r.session.day, r.live, r.minutesUntil]).toEqual(["Tuesday", false, 29 * 60 + 30]);
  });
  test("during Wednesday session → live", () => {
    const r = nextSession(junior, { day: 3, minutes: 18 * 60 })!;
    expect([r.session.day, r.live]).toEqual(["Wednesday", true]);
  });
  test("Saturday evening wraps to next Tuesday", () => {
    const r = nextSession(junior, { day: 6, minutes: 20 * 60 })!;
    expect(r.session.day).toBe("Tuesday");
  });
  test("no sessions → null", () => {
    expect(nextSession(officeGroups[1], { day: 1, minutes: 0 })).toBeNull();
  });
  test("easternNow reads New York wall time", () => {
    // 2026-12-01T23:00Z is Tuesday 6:00 PM EST
    expect(easternNow(new Date("2026-12-01T23:00:00Z"))).toEqual({ day: 2, minutes: 18 * 60 });
  });
});
