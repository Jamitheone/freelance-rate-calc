// Freelance hourly-rate math. Pure functions, no deps.
// Works back from take-home goal + expenses + tax to the hourly rate you must charge,
// given the weeks you actually work and the share of hours that are billable.

function round2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }

// incomeGoal: desired take-home pay/yr. expenses: annual business costs. taxPct: effective tax on gross.
// weeksOff: unpaid weeks/yr. hoursPerWeek: worked hours/wk. billablePct: % of those hours that are billable.
function rate(incomeGoal, expenses, taxPct, weeksOff, hoursPerWeek, billablePct) {
  incomeGoal = incomeGoal || 0; expenses = expenses || 0;
  var afterTakehome = incomeGoal + expenses;                // money the business must net after tax
  var t = Math.min(99.9, Math.max(0, taxPct || 0)) / 100;
  var gross = afterTakehome / (1 - t);                      // pre-tax revenue needed
  var weeks = Math.max(0, 52 - (weeksOff || 0));
  var billableHours = weeks * (hoursPerWeek || 0) * (Math.min(100, Math.max(0, billablePct || 0)) / 100);
  if (billableHours <= 0) return { gross: round2(gross), billableHours: 0, hourly: 0, daily: 0, weekly: 0, monthly: round2(gross / 12) };
  var hourly = gross / billableHours;
  return {
    gross: round2(gross),
    billableHours: Math.round(billableHours),
    hourly: round2(hourly),
    daily: round2(hourly * 8),
    weekly: round2(gross / weeks),
    monthly: round2(gross / 12),
  };
}

var API = { round2: round2, rate: rate };
if (typeof module !== "undefined" && module.exports) module.exports = API;
if (typeof window !== "undefined") window.ENGINE = API;
