# Freelance Rate Calculator

A fast, free hourly-rate calculator for freelancers and consultants. Runs entirely in your browser. No account, no tracking, works offline.

**[Open it live](https://jamitheone.github.io/freelance-rate-calc/)** — add it to your home screen to install.

- Works back from your take-home income goal to the hourly rate you must charge.
- Factors in business expenses, taxes, weeks off, and the share of hours that are actually billable.
- Shows day rate, revenue needed per year, and billable hours.

## How it works

In [`engine.js`](engine.js):

```
gross   = (incomeGoal + expenses) / (1 - taxRate)
billable = (52 - weeksOff) * hoursPerWeek * billableShare
hourly  = gross / billable
```

No dependencies, plain JavaScript. Run the math checks:

```bash
node test.js
```

## Note

The billable share is the lever most freelancers miss: admin, sales, and downtime are not billable, so charging as if every hour sells will leave you short. Estimate only, not financial or tax advice.

## License

MIT
