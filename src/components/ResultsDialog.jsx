
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import ResultsPanel from "./ResultsPanel";

export default function ResultsDialog({ result }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [result]);

  return (
    <dialog
      ref={dialogRef}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border border-white/70 bg-[#F8F8FC]/40 p-0 text-inherit shadow-2xl shadow-black/15 backdrop-blur-2xl backdrop:bg-black/30 backdrop:backdrop-blur-sm"
      aria-labelledby="mobile-results-title"
    >
      <div className="p-4 sm:p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2
              id="mobile-results-title"
              className="mt-1 text-xl font-bold tracking-tight text-[#18181B] sm:text-2xl"
            >
              Monthly Repayment
            </h2>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close results"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-white/70 text-[#52525B] shadow-sm backdrop-blur-xl transition hover:bg-white hover:text-[#624BEB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#624BEB]"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <ResultsPanel result={result} />

        <p className="mt-5 text-center text-xs leading-5 text-[#8A8A96]">
          Actual loan terms may vary depending on your lender.
        </p>
      </div>
    </dialog>
  );
}
