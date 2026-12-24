// Scheduling rules, kept apart from the page so they can be tested.
(function (root) {
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const PERIODS = { Lunch: 6, Dinner: 7 }; // hours in each shift

  function makeShifts() {
    return DAYS.flatMap((day, d) => Object.keys(PERIODS).map((period) => ({
      id: `${day}-${period}`, day, period, hours: PERIODS[period],
      needed: (d >= 4 ? 3 : 2) + (period === "Dinner" && d >= 4 ? 1 : 0),
    })));
  }

  const canWork = (person, shift) => person.available.includes(shift.id);

  function hoursFor(name, shifts, schedule) {
    return shifts.reduce((t, s) => t + ((schedule[s.id] || []).includes(name) ? s.hours : 0), 0);
  }

  // Fill the shifts with the fewest available people first. Give each spot
  // to whoever has the fewest hours so far (alphabetical if tied).
  function buildSchedule(people, shifts) {
    const schedule = Object.fromEntries(shifts.map((s) => [s.id, []]));
    const spare = (s) => people.filter((p) => canWork(p, s)).length - s.needed;
    for (const shift of [...shifts].sort((a, b) => spare(a) - spare(b))) {
      while (schedule[shift.id].length < shift.needed) {
        const next = people
          .map((p) => ({ p, hours: hoursFor(p.name, shifts, schedule) }))
          .filter(({ p, hours }) => canWork(p, shift) && !schedule[shift.id].includes(p.name)
            && hours + shift.hours <= p.maxHours)
          .sort((a, b) => a.hours - b.hours || a.p.name.localeCompare(b.p.name))[0];
        if (!next) break; // leave it open instead of breaking a rule
        schedule[shift.id].push(next.p.name);
      }
    }
    return schedule;
  }

  function findProblems(people, shifts, schedule) {
    const problems = [];
    for (const s of shifts) {
      const names = schedule[s.id] || [];
      const open = s.needed - names.length;
      if (open > 0) problems.push({ kind: "open", shift: s.id, text: `${s.day} ${s.period} needs ${open} more` });
      for (const p of people) {
        if (names.includes(p.name) && !canWork(p, s)) {
          problems.push({ kind: "rule", shift: s.id, text: `${p.name} can't work ${s.day} ${s.period}` });
        }
      }
    }
    for (const p of people) {
      const h = hoursFor(p.name, shifts, schedule);
      if (h > p.maxHours) problems.push({ kind: "rule", text: `${p.name} has ${h} hours, over the ${p.maxHours}-hour limit` });
    }
    return problems;
  }

  const api = { DAYS, PERIODS, makeShifts, buildSchedule, findProblems, hoursFor, canWork };
  if (typeof module !== "undefined") module.exports = api;
  else root.Scheduler = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
