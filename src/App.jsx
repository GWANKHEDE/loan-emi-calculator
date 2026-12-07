import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, IndianRupee, ShieldCheck } from "lucide-react";
import LoanForm from "./components/LoanForm";
import ResultsDialog from "./components/ResultsDialog";
import ResultsPanel from "./components/ResultsPanel";
import { calculateEMI } from "./services/emiCalculator";
import "./App.css";

const initialValues = {
  amount: "500000",
  rate: "10.5",
  years: "5",
};

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const [calculationError, setCalculationError] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 1023px)");
    const updateViewport = () => setIsMobile(mobileQuery.matches);

    updateViewport();
    mobileQuery.addEventListener("change", updateViewport);
    return () => mobileQuery.removeEventListener("change", updateViewport);
  }, []);

  const handleCalculate = (data, validationErrors) => {
    setErrors(validationErrors ?? {});
    setCalculationError("");
    if (!data) {
      setResult(null);
      return;
    }

    try {
      setResult(calculateEMI(data));
    } catch (error) {
      setResult(null);
      setCalculationError(
        error instanceof Error
          ? error.message
          : "Unable to calculate this estimate. Please check your details.",
      );
    }
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-8 text-center sm:mb-10"
        >
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D5DFB] to-[#4935D4] text-white shadow-md shadow-indigo-500/20">
              <Calculator size={30} strokeWidth={2.2} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#1d1d1f] sm:text-3xl md:text-4xl">
              Loan EMI Calculator
            </h1>
          </div>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#68736f] sm:text-base">
            Get a clear view of Loan EMI Payments
          </p>
        </motion.header>

        <div className="grid items-start gap-5 lg:grid-cols-5 lg:gap-8">
          <section className="rounded-3xl border border-[#e7e9e5] bg-white p-5 shadow-[0_20px_60px_-48px_rgba(23,33,43,0.35)] sm:p-7 lg:col-span-2">
            <div className="mb-6">
              <h2 className="mt-1 text-xl font-bold tracking-tight text-[#17212b]">
                Your loan details
              </h2>
              <p className="mt-2 text-sm leading-5 text-[#77817c]">
                Enter a few details to estimate your monthly repayment.
              </p>
            </div>
            <LoanForm
              values={values}
              errors={errors}
              calculationError={calculationError}
              setValues={(next, field) => {
                setValues(next);
                setErrors((previous) => {
                  const updated = { ...previous };
                  delete updated[field];
                  return updated;
                });
                setCalculationError("");
                setResult(null);
              }}
              onCalculate={handleCalculate}
            />
            <div className="mt-5 flex items-start gap-2.5 border-t border-[#edf0ed] pt-4 text-xs leading-5 text-[#77817c]">
              <ShieldCheck
                size={26}
                className="mt-2! shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
              <p>
                Estimates use a reducing-balance method. Lender fees and
                repayment schedules may vary.
              </p>
            </div>
          </section>

          {!isMobile && (
            <section className="lg:col-span-3" aria-live="polite">
              {result ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <h2 className="mt-1 text-xl font-bold tracking-tight text-[#17212b]">
                      Your Monthly Repayment
                    </h2>
                  </div>
                  <ResultsPanel result={result} />
                </motion.div>
              ) : (
                <div className="flex min-h-[24rem] flex-col items-center justify-center rounded-3xl border border-dashed border-[#d6ddd7] bg-white/70 p-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf4f0] text-[#52796e]">
                    <IndianRupee size={26} strokeWidth={1.8} />
                  </div>
                  <h2 className="text-lg font-bold tracking-tight text-[#25332f]">
                    Your estimate will appear here
                  </h2>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#77817c]">
                    Add your loan details to see the monthly EMI and payment
                    breakdown.
                  </p>
                </div>
              )}
            </section>
          )}
        </div>

        <footer className="mt-8 text-center text-xs leading-5 text-[#8a938e] sm:mt-10">
          Just a quick estimate to help you plan. Actual loan terms may vary.
        </footer>
      </div>
      {isMobile && result && <ResultsDialog result={result} />}
    </main>
  );
}
