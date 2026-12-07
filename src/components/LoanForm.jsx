import { motion } from "framer-motion";
import { loanSchema } from "../schemas/loanSchema";

const fields = [
  {
    name: "amount",
    label: "Loan Amount",
    suffix: "₹",
    placeholder: "500000",
    min: 1000,
    max: 1000000000,
  },
  {
    name: "rate",
    label: "Annual Interest Rate",
    suffix: "% p.a.",
    placeholder: "10.5",
    min: 0,
    max: 100,
  },
  {
    name: "years",
    label: "Loan Tenure",
    suffix: "years",
    placeholder: "5",
    min: 1,
    max: 50,
  },
];

export default function LoanForm({
  values,
  errors,
  setValues,
  onCalculate,
  calculationError,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const result = loanSchema.safeParse(values);
    onCalculate(result.success ? result.data : null, result.error?.flatten().fieldErrors);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {fields.map(({ name, label, suffix, placeholder, min, max }) => {
        const error = errors[name]?.[0];
        const errorId = `${name}-error`;

        return (
          <div key={name}>
            <label
              htmlFor={name}
              className="mb-2 block text-sm font-semibold text-[#34413c]"
            >
              {label}
            </label>
            <div
              className={`flex items-center rounded-xl border bg-white transition focus-within:ring-4 ${
                error
                  ? "border-[#c85a50] focus-within:border-[#c85a50] focus-within:ring-[#c85a50]/10"
                  : "border-[#dfe4df] focus-within:border-[#52796e] focus-within:ring-[#52796e]/10"
              }`}
            >
              <input
                id={name}
                name={name}
                type="number"
                inputMode="decimal"
                min={min}
                max={max}
                step={name === "years" ? "1" : "any"}
                placeholder={placeholder}
                value={values[name]}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                onChange={(e) =>
                  setValues((previous) => ({
                    ...previous,
                    [name]: e.target.value,
                  }), name)
                }
                className="min-w-0 flex-1 rounded-l-xl bg-transparent px-4 py-3.5 text-base font-medium text-[#17212b] outline-none placeholder:font-normal placeholder:text-[#a3ada7]"
              />
              <span className="px-4 text-sm font-medium text-[#7b8680]">
                {suffix}
              </span>
            </div>
            {error && (
              <p
                id={errorId}
                role="alert"
                className="mt-2 text-sm font-medium text-[#b74e45]"
              >
                {error}
              </p>
            )}
          </div>
        );
      })}

      {calculationError && (
        <p role="alert" className="text-sm font-medium text-[#b74e45]">
          {calculationError}
        </p>
      )}

      <motion.button
        whileTap={{ scale: 0.99 }}
        type="submit"
        className="capitalize w-full cursor-pointer rounded-xl bg-[#624BEB] py-3.5 font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-[#4935D4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#624BEB]">
        Calculate Monthly EMI
      </motion.button>
    </form>
  );
}
