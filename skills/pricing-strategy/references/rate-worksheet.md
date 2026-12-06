# Freelance & Agency Rate Worksheet

Calculate rates strictly from user-supplied figures. Replace every unstated figure with `[ISI: ...]` / `[FILL IN: ...]`.

---

## 1. Monthly Cost & Income Baseline
- Living / personal take-home need per month: `[ISI: nominal per bulan]`
- Business overhead per month (software, internet, hardware reserve, coworking): `[ISI: biaya operasional]`
- Monthly savings / profit margin target: `[ISI: target tabungan/profit]`
- **Net Monthly Target** = `Living + Overhead + Savings`
- Tax / statutory reserve (only if user provides %): `[ISI: % pajak pilihan Anda]`
- **Gross Monthly Revenue Needed** = `Net Monthly Target / (1 - TaxRate)` *(if tax rate provided; otherwise mark `[belum dihitung]`)*

## 2. Realistic Billable Capacity
- Total work hours per week: `[ISI: jam kerja/minggu, mis. 40]`
- Non-billable ratio (sales, admin, learning, finance): `[ISI: % non-billable, mis. 30-40%]`
- **Billable hours per week** = `Total Hours x (1 - NonBillableRatio)`
- Working weeks per month (accounting for holidays/sick buffer): `[ISI: minggu efektif, mis. 4]`
- **Billable hours per month** = `Billable hours per week x Working weeks`

## 3. Rate Formulas
- **Hourly Rate** = `Gross Monthly Revenue Needed / Billable hours per month`
- **Day Rate** = `Hourly Rate x Billable hours per day`
- **Fixed Project Floor** = `(Estimated Hours x Hourly Rate) + (Risk Buffer % x Base) + Third-Party Direct Costs`

## 4. Arithmetic Check Line
Always print a plain verification equation using the exact numbers:
`Check: (Gross Monthly Target [X]) / (Monthly Billable Hours [Y]) = [Hourly Rate Z]`
