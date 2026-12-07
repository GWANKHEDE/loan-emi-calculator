import Decimal from "decimal.js";
import { loanSchema } from "../schemas/loanSchema.js";

const FinancialDecimal = Decimal.clone({
  precision: 40,
  rounding: Decimal.ROUND_HALF_UP,
});

export const calculateEMI = (input) => {
  const parsed = loanSchema.safeParse(input);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Invalid loan details");
  }

  const { amount, rate, years } = parsed.data;
  const principal = new FinancialDecimal(amount);
  const monthlyRate = new FinancialDecimal(rate).div(1200);
  const months = years * 12;

  if (!Number.isInteger(months) || months <= 0) {
    throw new Error("Invalid loan duration");
  }

  const growthFactor = monthlyRate.plus(1).pow(months);
  const emi = monthlyRate.isZero() || growthFactor.eq(1)
    ? principal.div(months)
    : principal
        .mul(monthlyRate)
        .mul(growthFactor)
        .div(growthFactor.minus(1));

  const totalPayment = emi.mul(months);
  const totalInterest = FinancialDecimal.max(
    totalPayment.minus(principal),
    0
  );

  return {
    emi: emi.toFixed(2),
    principal: principal.toFixed(2),
    interest: totalInterest.toDecimalPlaces(2).toFixed(2),
    total: totalPayment.toDecimalPlaces(2).toFixed(2),
    months,
  };
};
