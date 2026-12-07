import EmiChart from "./EmiChart";
import ResultCard from "./ResultCard";
import { formatINR } from "../utils/currency";

export default function ResultsPanel({ result }) {
  return (
    <div className="space-y-4 sm:space-y-5">
      <ResultCard result={result} />

      <div className="rounded-3xl border border-white/80 bg-white/60 p-5 shadow-[0_8px_32px_rgba(31,41,55,0.06)] backdrop-blur-xl sm:p-7">
        <EmiChart result={result} />

        <div className="mt-6 space-y-4 border-t border-black/[0.06] pt-5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#71717A]">Loan duration</span>
            <strong className="font-semibold text-[#18181B]">
              {result.months} months
            </strong>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[#71717A]">Principal + interest</span>
            <strong className="font-semibold text-[#18181B]">
              {formatINR(result.total)}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
