import { z } from "zod";
import Decimal from "decimal.js";

const numeric = (min, max, label) =>
  z.preprocess(
    (value) => {
      if (value == null || (typeof value === "string" && value.trim() === "")) {
        return undefined;
      }

      if (typeof value === "number") return value;
      if (typeof value !== "string") return NaN;
      return Number(value);
    },
    z.number({
      error: (issue) =>
        issue.input === undefined
          ? `${label} is required`
          : `${label} must be a valid number`,
    })
      .finite(`${label} must be a valid number`)
      .min(min, `${label} must be at least ${min}`)
      .max(max, `${label} cannot exceed ${max}`)
  );

export const loanSchema = z.object({
  amount: numeric(1000, 1000000000, "Loan amount").refine(
    (value) => new Decimal(value).decimalPlaces() <= 2,
    "Loan amount can have at most 2 decimal places"
  ),
  rate: numeric(0, 100, "Interest rate"),
  years: numeric(1, 50, "Tenure").refine(
    Number.isInteger,
    "Tenure must be a whole number of years"
  ),
});
