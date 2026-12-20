// Node oracle for freelance-rate math. Run: node web/test.js
var E = require("./engine.js");
function ok(c, m) { if (!c) throw new Error("FAIL: " + m); }
function near(a, b, tol, m) { if (Math.abs(a - b) > tol) throw new Error("FAIL: " + m + " (" + a + " vs " + b + ")"); }

// Goal $80k take-home, $10k expenses, 25% tax, 4 weeks off, 40 hrs/wk, 60% billable.
// gross = 90000 / 0.75 = 120000; weeks = 48; billable = 48*40*0.6 = 1152; hourly = 120000/1152 = 104.17.
var r = E.rate(80000, 10000, 25, 4, 40, 60);
near(r.gross, 120000, 1, "gross revenue needed");
ok(r.billableHours === 1152, "billable hours = 1152, got " + r.billableHours);
near(r.hourly, 104.17, 0.5, "hourly rate");
near(r.daily, r.hourly * 8, 0.1, "day rate = 8h (rounding)");
near(r.weekly, 120000 / 48, 1, "weekly = gross / working weeks");
near(r.monthly, 10000, 1, "monthly = gross / 12");

// 0% tax, 100% billable, no time off: hourly = (goal+exp) / (52*hrs).
var r2 = E.rate(52000, 0, 0, 0, 40, 100);
near(r2.hourly, 52000 / (52 * 40), 0.01, "0 tax/100% billable hourly");

// Higher tax raises the required rate.
ok(E.rate(80000, 10000, 40, 4, 40, 60).hourly > r.hourly, "higher tax -> higher rate");
// Fewer billable hours raises the required rate.
ok(E.rate(80000, 10000, 25, 4, 40, 40).hourly > r.hourly, "less billable -> higher rate");

// Zero billable hours: no divide-by-zero, hourly 0.
var z = E.rate(80000, 0, 25, 52, 40, 60); // 52 weeks off -> 0 weeks
near(z.hourly, 0, 0.001, "no billable hours -> hourly 0, no crash");

console.log("freelance-rate-calc tests ok (goal 80k+10k exp/25% tax/48wk/60% billable -> $" +
  r.hourly + "/hr, $" + r.daily + "/day, " + r.billableHours + " billable hrs)");
