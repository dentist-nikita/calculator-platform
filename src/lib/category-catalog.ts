export type CategoryTool = { name: string; path: string };
export type CategorySection = { id: string; title: string; tools: CategoryTool[] };
export type CategoryCatalog = { id: string; title: string; description: string; sections: CategorySection[] };

function parseTools(rows: string): CategoryTool[] {
  return rows.trim().split("\n").map((row) => {
    const [name, path] = row.trim().split("|");
    return { name, path };
  });
}

export const liveCalculatorPaths = new Set([
  "/scientific-calculator.html",
  "/fraction-calculator.html",
  "/percent-calculator.html",
  "/random-number-generator.html",
  "/percent-error-calculator.html",
  "/exponent-calculator.html",
  "/binary-calculator.html",
  "/hex-calculator.html",
  "/half-life-calculator.html",
  "/quadratic-formula-calculator.html",
  "/log-calculator.html",
  "/ratio-calculator.html",
  "/root-calculator.html",
  "/lcm-calculator.html",
  "/gcf-calculator.html",
  "/factor-calculator.html",
  "/rounding-calculator.html",
  "/matrix-calculator.html",
  "/scientific-notation-calculator.html",
  "/big-number-calculator.html",
  "/standard-deviation-calculator.html",
  "/number-sequence-calculator.html",
  "/sample-size-calculator.html",
  "/probability-calculator.html",
  "/statistics-calculator.html",
  "/mean-median-mode-range-calculator.html",
  "/permutation-and-combination-calculator.html",
  "/z-score-calculator.html",
  "/confidence-interval-calculator.html",
  "/triangle-calculator.html",
  "/volume-calculator.html",
  "/slope-calculator.html",
  "/area-calculator.html",
  "/distance-calculator.html",
  "/circle-calculator.html",
  "/surface-area-calculator.html",
  "/pythagorean-theorem-calculator.html",
  "/right-triangle-calculator.html",
  "/mortgage-calculator.html",
  "/amortization-calculator.html",
  "/mortgage-payoff-calculator.html",
  "/house-affordability-calculator.html",
  "/rent-calculator.html",
  "/debt-ratio-calculator.html",
  "/real-estate-calculator.html",
  "/refinance-calculator.html",
  "/rental-property-calculator.html",
  "/apr-calculator.html",
  "/fha-loan-calculator.html",
  "/va-mortgage-calculator.html",
  "/home-equity-loan-calculator.html",
  "/heloc-calculator.html",
  "/down-payment-calculator.html",
  "/rent-vs-buy-calculator.html",
  "/auto-loan-calculator.html",
  "/cash-back-or-low-interest-calculator.html",
  "/auto-lease-calculator.html",
  "/interest-calculator.html",
  "/investment-calculator.html",
  "/finance-calculator.html",
  "/compound-interest-calculator.html",
  "/interest-rate-calculator.html",
  "/savings-calculator.html",
  "/simple-interest-calculator.html",
  "/cd-calculator.html",
  "/bond-calculator.html",
  "/mutual-fund-calculator.html",
  "/average-return-calculator.html",
  "/irr-calculator.html",
  "/roi-calculator.html",
  "/payback-period-calculator.html",
  "/present-value-calculator.html",
  "/future-value-calculator.html",
  "/retirement-calculator.html",
  "/401k-calculator.html",
  "/pension-calculator.html",
  "/social-security-calculator.html",
  "/annuity-calculator.html",
  "/annuity-payout-calculator.html",
  "/roth-ira-calculator.html",
  "/ira-calculator.html",
  "/rmd-calculator.html",
  "/tax-calculator.html",
  "/salary-calculator.html",
  "/marriage-calculator.html",
  "/estate-tax-calculator.html",
  "/take-home-pay-calculator.html",
  "/loan-calculator.html",
  "/payment-calculator.html",
  "/currency-calculator.html",
  "/inflation-calculator.html",
  "/sales-tax-calculator.html",
  "/credit-card-calculator.html",
  "/credit-card-payoff-calculator.html",
  "/debt-payoff-calculator.html",
  "/debt-consolidation-calculator.html",
  "/repayment-calculator.html",
  "/student-loan-calculator.html",
  "/college-cost-calculator.html",
  "/vat-calculator.html",
  "/depreciation-calculator.html",
  "/margin-calculator.html",
  "/discount-calculator.html",
  "/business-loan-calculator.html",
  "/personal-loan-calculator.html",
  "/boat-loan-calculator.html",
  "/lease-calculator.html",
  "/budget-calculator.html",
  "/commission-calculator.html",
  "/bmi-calculator.html",
  "/calorie-calculator.html",
  "/body-fat-calculator.html",
  "/bmr-calculator.html",
  "/ideal-weight-calculator.html",
  "/pace-calculator.html",
  "/army-body-fat-calculator.html",
  "/lean-body-mass-calculator.html",
  "/healthy-weight-calculator.html",
  "/calories-burned-calculator.html",
  "/one-rep-max-calculator.html",
  "/target-heart-rate-calculator.html",
  "/pregnancy-calculator.html",
  "/pregnancy-weight-gain-calculator.html",
  "/pregnancy-conception-calculator.html",
  "/due-date-calculator.html",
  "/ovulation-calculator.html",
  "/conception-calculator.html",
  "/period-calculator.html",
  "/macro-calculator.html",
  "/carbohydrate-calculator.html",
  "/protein-calculator.html",
  "/fat-intake-calculator.html",
  "/tdee-calculator.html",
  "/gfr-calculator.html",
  "/body-type-calculator.html",
  "/body-surface-area-calculator.html",
  "/bac-calculator.html",
  "/age-calculator.html",
  "/date-calculator.html",
  "/time-calculator.html",
  "/hours-calculator.html",
  "/time-card-calculator.html",
  "/time-zone-calculator.html",
  "/time-duration-calculator.html",
  "/day-counter.html",
  "/day-of-the-week-calculator.html",
  "/concrete-calculator.html",
  "/btu-calculator.html",
  "/square-footage-calculator.html",
  "/stair-calculator.html",
  "/roofing-calculator.html",
  "/tile-calculator.html",
  "/mulch-calculator.html",
  "/gravel-calculator.html",
  "/height-calculator.html",
  "/conversion-calculator.html",
  "/gdp-calculator.html",
  "/density-calculator.html",
  "/mass-calculator.html",
  "/weight-calculator.html",
  "/speed-calculator.html",
  "/molarity-calculator.html",
  "/molecular-weight-calculator.html",
  "/roman-numeral-converter.html",
  "/voltage-drop-calculator.html",
  "/resistor-calculator.html",
  "/ohms-law-calculator.html",
  "/electricity-calculator.html",
  "/ip-subnet-calculator.html",
  "/password-generator.html",
  "/bandwidth-calculator.html",
  "/base64-encode-decode.html",
  "/url-encode-decode.html",
  "/gpa-calculator.html",
  "/grade-calculator.html",
  "/bra-size-calculator.html",
  "/shoe-size-conversion.html",
  "/tip-calculator.html",
  "/golf-handicap-calculator.html",
  "/sleep-calculator.html",
  "/wind-chill-calculator.html",
  "/heat-index-calculator.html",
  "/dew-point-calculator.html",
  "/fuel-cost-calculator.html",
  "/gas-mileage-calculator.html",
  "/horsepower-calculator.html",
  "/engine-horsepower-calculator.html",
  "/mileage-calculator.html",
  "/tire-size-calculator.html",
  "/dice-roller.html",
  "/love-calculator.html",
]);

export const categoryRoutes: Record<string, string> = {
  math: "/math",
  financial: "/financial-calculator.html",
  health: "/fitness-and-health-calculator.html",
  other: "/other-calculator.html",
};

export const categoryCatalog: Record<string, CategoryCatalog> = {
  math: {
    id: "math",
    title: "Math Calculators",
    description: "Browse basic math, statistics, and geometry calculators. The Percentage Calculator is available now; other tools are planned.",
    sections: [
      { id: "basic-math", title: "Basic Math", tools: parseTools(`Scientific Calculator|scientific-calculator.html
Fraction Calculator|fraction-calculator.html
Percentage Calculator|percent-calculator.html
Random Number Generator|random-number-generator.html
Percent Error Calculator|percent-error-calculator.html
Exponent Calculator|exponent-calculator.html
Binary Calculator|binary-calculator.html
Hex Calculator|hex-calculator.html
Half-Life Calculator|half-life-calculator.html
Quadratic Formula Calculator|quadratic-formula-calculator.html
Log Calculator|log-calculator.html
Ratio Calculator|ratio-calculator.html
Root Calculator|root-calculator.html
Least Common Multiple Calculator|lcm-calculator.html
Greatest Common Factor Calculator|gcf-calculator.html
Factor Calculator|factor-calculator.html
Rounding Calculator|rounding-calculator.html
Matrix Calculator|matrix-calculator.html
Scientific Notation Calculator|scientific-notation-calculator.html
Big Number Calculator|big-number-calculator.html`) },
      { id: "statistics", title: "Statistics", tools: parseTools(`Standard Deviation Calculator|standard-deviation-calculator.html
Number Sequence Calculator|number-sequence-calculator.html
Sample Size Calculator|sample-size-calculator.html
Probability Calculator|probability-calculator.html
Statistics Calculator|statistics-calculator.html
Mean, Median, Mode, Range Calculator|mean-median-mode-range-calculator.html
Permutation and Combination Calculator|permutation-and-combination-calculator.html
Z-score Calculator|z-score-calculator.html
Confidence Interval Calculator|confidence-interval-calculator.html`) },
      { id: "geometry", title: "Geometry", tools: parseTools(`Triangle Calculator|triangle-calculator.html
Volume Calculator|volume-calculator.html
Slope Calculator|slope-calculator.html
Area Calculator|area-calculator.html
Distance Calculator|distance-calculator.html
Circle Calculator|circle-calculator.html
Surface Area Calculator|surface-area-calculator.html
Pythagorean Theorem Calculator|pythagorean-theorem-calculator.html
Right Triangle Calculator|right-triangle-calculator.html`) },
    ],
  },
  financial: {
    id: "financial",
    title: "Financial Calculators",
    description: "Browse calculators for mortgages, loans, investing, retirement, taxes, and everyday financial decisions.",
    sections: [
      { id: "mortgage-real-estate", title: "Mortgage and Real Estate", tools: parseTools(`Mortgage Calculator|mortgage-calculator.html
Amortization Calculator|amortization-calculator.html
Mortgage Payoff Calculator|mortgage-payoff-calculator.html
House Affordability Calculator|house-affordability-calculator.html
Rent Calculator|rent-calculator.html
Debt-to-Income Ratio Calculator|debt-ratio-calculator.html
Real Estate Calculator|real-estate-calculator.html
Refinance Calculator|refinance-calculator.html
Rental Property Calculator|rental-property-calculator.html
APR Calculator|apr-calculator.html
FHA Loan Calculator|fha-loan-calculator.html
VA Mortgage Calculator|va-mortgage-calculator.html
Home Equity Loan Calculator|home-equity-loan-calculator.html
HELOC Calculator|heloc-calculator.html
Down Payment Calculator|down-payment-calculator.html
Rent vs. Buy Calculator|rent-vs-buy-calculator.html`) },
      { id: "auto", title: "Auto", tools: parseTools(`Auto Loan Calculator|auto-loan-calculator.html
Cash Back or Low Interest Calculator|cash-back-or-low-interest-calculator.html
Auto Lease Calculator|auto-lease-calculator.html`) },
      { id: "investment", title: "Investment", tools: parseTools(`Interest Calculator|interest-calculator.html
Investment Calculator|investment-calculator.html
Finance Calculator|finance-calculator.html
Compound Interest Calculator|compound-interest-calculator.html
Interest Rate Calculator|interest-rate-calculator.html
Savings Calculator|savings-calculator.html
Simple Interest Calculator|simple-interest-calculator.html
CD Calculator|cd-calculator.html
Bond Calculator|bond-calculator.html
Mutual Fund Calculator|mutual-fund-calculator.html
Average Return Calculator|average-return-calculator.html
IRR Calculator|irr-calculator.html
ROI Calculator|roi-calculator.html
Payback Period Calculator|payback-period-calculator.html
Present Value Calculator|present-value-calculator.html
Future Value Calculator|future-value-calculator.html`) },
      { id: "retirement", title: "Retirement", tools: parseTools(`Retirement Calculator|retirement-calculator.html
401K Calculator|401k-calculator.html
Pension Calculator|pension-calculator.html
Social Security Calculator|social-security-calculator.html
Annuity Calculator|annuity-calculator.html
Annuity Payout Calculator|annuity-payout-calculator.html
Roth IRA Calculator|roth-ira-calculator.html
IRA Calculator|ira-calculator.html
RMD Calculator|rmd-calculator.html`) },
      { id: "tax-salary", title: "Tax and Salary", tools: parseTools(`Income Tax Calculator|tax-calculator.html
Salary Calculator|salary-calculator.html
Marriage Tax Calculator|marriage-calculator.html
Estate Tax Calculator|estate-tax-calculator.html
Take-Home-Paycheck Calculator|take-home-pay-calculator.html`) },
      { id: "financial-other", title: "Other", tools: parseTools(`Loan Calculator|loan-calculator.html
Payment Calculator|payment-calculator.html
Currency Calculator|currency-calculator.html
Inflation Calculator|inflation-calculator.html
Sales Tax Calculator|sales-tax-calculator.html
Credit Card Calculator|credit-card-calculator.html
Credit Cards Payoff Calculator|credit-card-payoff-calculator.html
Debt Payoff Calculator|debt-payoff-calculator.html
Debt Consolidation Calculator|debt-consolidation-calculator.html
Repayment Calculator|repayment-calculator.html
Student Loan Calculator|student-loan-calculator.html
College Cost Calculator|college-cost-calculator.html
VAT Calculator|vat-calculator.html
Depreciation Calculator|depreciation-calculator.html
Margin Calculator|margin-calculator.html
Discount Calculator|discount-calculator.html
Business Loan Calculator|business-loan-calculator.html
Personal Loan Calculator|personal-loan-calculator.html
Boat Loan Calculator|boat-loan-calculator.html
Lease Calculator|lease-calculator.html
Budget Calculator|budget-calculator.html
Commission Calculator|commission-calculator.html`) },
    ],
  },
  health: {
    id: "health",
    title: "Fitness & Health Calculators",
    description: "Browse fitness, pregnancy, nutrition, and health reference calculators. Results are estimates and do not replace professional advice.",
    sections: [
      { id: "fitness", title: "Fitness", tools: parseTools(`BMI Calculator|bmi-calculator.html
Calorie Calculator|calorie-calculator.html
Body Fat Calculator|body-fat-calculator.html
BMR Calculator|bmr-calculator.html
Ideal Weight Calculator|ideal-weight-calculator.html
Pace Calculator|pace-calculator.html
Army Body Fat Calculator|army-body-fat-calculator.html
Lean Body Mass Calculator|lean-body-mass-calculator.html
Healthy Weight Calculator|healthy-weight-calculator.html
Calories Burned Calculator|calories-burned-calculator.html
One Rep Max Calculator|one-rep-max-calculator.html
Target Heart Rate Calculator|target-heart-rate-calculator.html`) },
      { id: "pregnancy", title: "Pregnancy", tools: parseTools(`Pregnancy Calculator|pregnancy-calculator.html
Pregnancy Weight Gain Calculator|pregnancy-weight-gain-calculator.html
Pregnancy Conception Calculator|pregnancy-conception-calculator.html
Due Date Calculator|due-date-calculator.html
Ovulation Calculator|ovulation-calculator.html
Conception Calculator|conception-calculator.html
Period Calculator|period-calculator.html`) },
      { id: "health-other", title: "Other", tools: parseTools(`Macro Calculator|macro-calculator.html
Carbohydrate Calculator|carbohydrate-calculator.html
Protein Calculator|protein-calculator.html
Fat Intake Calculator|fat-intake-calculator.html
TDEE Calculator|tdee-calculator.html
GFR Calculator|gfr-calculator.html
Body Type Calculator|body-type-calculator.html
Body Surface Area Calculator|body-surface-area-calculator.html
BAC Calculator|bac-calculator.html`) },
    ],
  },
  other: {
    id: "other",
    title: "Other Calculators",
    description: "Explore date and time, home, measurement, internet, utility, weather, transport, and entertainment calculators.",
    sections: [
      { id: "date-time", title: "Date and Time", tools: parseTools(`Age Calculator|age-calculator.html
Date Calculator|date-calculator.html
Time Calculator|time-calculator.html
Hours Calculator|hours-calculator.html
Time Card Calculator|time-card-calculator.html
Time Zone Calculator|time-zone-calculator.html
Time Duration Calculator|time-duration-calculator.html
Day Counter|day-counter.html
Day of the Week Calculator|day-of-the-week-calculator.html`) },
      { id: "housing-building", title: "Housing/Building", tools: parseTools(`Concrete Calculator|concrete-calculator.html
BTU Calculator|btu-calculator.html
Square Footage Calculator|square-footage-calculator.html
Stair Calculator|stair-calculator.html
Roofing Calculator|roofing-calculator.html
Tile Calculator|tile-calculator.html
Mulch Calculator|mulch-calculator.html
Gravel Calculator|gravel-calculator.html`) },
      { id: "measurements-units", title: "Various Measurements/Units", tools: parseTools(`Height Calculator|height-calculator.html
Conversion Calculator|conversion-calculator.html
GDP Calculator|gdp-calculator.html
Density Calculator|density-calculator.html
Mass Calculator|mass-calculator.html
Weight Calculator|weight-calculator.html
Speed Calculator|speed-calculator.html
Molarity Calculator|molarity-calculator.html
Molecular Weight Calculator|molecular-weight-calculator.html
Roman Numeral Converter|roman-numeral-converter.html`) },
      { id: "electronics-circuits", title: "Electronics/Circuits", tools: parseTools(`Voltage Drop Calculator|voltage-drop-calculator.html
Resistor Calculator|resistor-calculator.html
Ohms Law Calculator|ohms-law-calculator.html
Electricity Calculator|electricity-calculator.html`) },
      { id: "internet", title: "Internet", tools: parseTools(`IP Subnet Calculator|ip-subnet-calculator.html
Password Generator|password-generator.html
Bandwidth Calculator|bandwidth-calculator.html
Base64 Encode / Decode|base64-encode-decode.html
URL Encode / Decode|url-encode-decode.html`) },
      { id: "everyday-utility", title: "Everyday Utility", tools: parseTools(`GPA Calculator|gpa-calculator.html
Grade Calculator|grade-calculator.html
Bra Size Calculator|bra-size-calculator.html
Shoe Size Conversion|shoe-size-conversion.html
Tip Calculator|tip-calculator.html
Golf Handicap Calculator|golf-handicap-calculator.html
Sleep Calculator|sleep-calculator.html`) },
      { id: "weather", title: "Weather", tools: parseTools(`Wind Chill Calculator|wind-chill-calculator.html
Heat Index Calculator|heat-index-calculator.html
Dew Point Calculator|dew-point-calculator.html`) },
      { id: "transportation", title: "Transportation", tools: parseTools(`Fuel Cost Calculator|fuel-cost-calculator.html
Gas Mileage Calculator|gas-mileage-calculator.html
Horsepower Calculator|horsepower-calculator.html
Engine Horsepower Calculator|engine-horsepower-calculator.html
Mileage Calculator|mileage-calculator.html
Tire Size Calculator|tire-size-calculator.html`) },
      { id: "entertainment", title: "Entertainment/Anecdotes", tools: parseTools(`Dice Roller|dice-roller.html
Love Calculator|love-calculator.html`) },
    ],
  },
};

export function getCatalogCalculator(path: string) {
  for (const category of Object.values(categoryCatalog)) {
    for (const section of category.sections) {
      const calculator = section.tools.find((tool) => tool.path === path);
      if (calculator) return { calculator, category };
    }
  }
  return undefined;
}

export function getPlannedCalculatorPaths() {
  const excludedRoutes = new Set([
    ...liveCalculatorPaths,
    "/financial-calculator.html",
    "/fitness-and-health-calculator.html",
    "/other-calculator.html",
  ]);

  return [...new Set(Object.values(categoryCatalog).flatMap((category) => category.sections.flatMap((section) => section.tools.map((tool) => `/${tool.path}`))))]
    .filter((path) => !excludedRoutes.has(path));
}
