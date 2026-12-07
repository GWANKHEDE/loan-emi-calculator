Loan EMI Calculator

A responsive Loan EMI Calculator built using React, JSX, Tailwind CSS, Framer Motion, Zod, Chart.js and Decimal.js.

Features
- Calculate monthly loan EMI, total interest and total repayment.
- Visualize principal versus interest using a doughnut chart.
- Validate values and financial boundaries with field-level error messages.
- Handle zero-interest loans and calculate with high-precision decimal arithmetic.
- Show results in an accessible dialog on smaller screens and inline on desktop.
- Adapt the layout for mobile, tablet and desktop.
Tech Stack
React + Vite
JavaScript (JSX)
Tailwind CSS
Framer Motion
Zod
Chart.js
Decimal.js
Lucide React
Installation
bash
git clone YOUR_REPOSITORY_URL
cd loan-emi-calculator
npm install
npm run dev


Open the local URL displayed by Vite.

EMI Formula

For a reducing-balance loan:

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

P = Principal loan amount
R = Monthly interest rate (annual rate / 1200)
N = Total number of monthly installments

For zero-interest loans:

EMI = P / N

Validation
- Loan amount: ₹1,000 to ₹1,000,000,000, with up to two decimal places.
- Annual interest rate: 0% to 100%.
- Tenure: 1 to 50 whole years.

Financial Precision

Decimal.js is used for calculation precision without changing its global configuration. Currency is displayed to two decimal places; total payment is based on the unrounded EMI before display rounding. Rates too small to change the growth factor at the configured calculation precision are treated as zero in the estimate. Actual lender schedules can differ due to installment-level rounding and fees.

Disclaimer

This calculator provides indicative EMI estimates and is not a loan approval or financial offer.