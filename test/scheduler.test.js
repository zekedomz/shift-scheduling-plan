const { test } = require("node:test");
const assert = require("node:assert/strict");
const { makeShifts, buildSchedule, findProblems, hoursFor } = require("../prototype/scheduler.js");

const shifts = makeShifts();
const all = shifts.map((s) => s.id);
const team = (n, extra = {}) => Array.from({ length: n }, (_, i) =>
  ({ name: `P${i}`, maxHours: 40, available: all, ...extra }));

test("a big enough team fills every shift with no problems", () => {
  const people = team(9);
  assert.deepEqual(findProblems(people, shifts, buildSchedule(people, shifts)), []);
});

test("nobody works a shift they said they can't", () => {
  const people = team(8);
  people[0] = { ...people[0], available: ["Mon-Lunch"] };
  const plan = buildSchedule(people, shifts);
  assert.deepEqual(all.filter((id) => plan[id].includes("P0")), ["Mon-Lunch"]);
});

test("hour limits hold and unfilled spots are reported", () => {
  const people = team(2, { maxHours: 13 });
  const plan = buildSchedule(people, shifts);
  for (const p of people) assert.ok(hoursFor(p.name, shifts, plan) <= 13);
  assert.ok(findProblems(people, shifts, plan).some((p) => p.kind === "open"));
});

test("hours are shared fairly when everyone can work", () => {
  const people = team(9);
  const plan = buildSchedule(people, shifts);
  const hours = people.map((p) => hoursFor(p.name, shifts, plan));
  assert.ok(Math.max(...hours) - Math.min(...hours) <= 7, hours.join());
});

test("a manual change that breaks a rule is flagged", () => {
  const people = [{ name: "Ana", maxHours: 5, available: [] }];
  const texts = findProblems(people, shifts, { "Mon-Lunch": ["Ana"] })
    .filter((p) => p.kind === "rule").map((p) => p.text);
  assert.equal(texts.length, 2);
});
