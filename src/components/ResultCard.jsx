
import { motion } from "framer-motion";
import { formatINR } from "../utils/currency";

export default function ResultCard({ result }) {
  const cards = [
    { label: "Monthly EMI", value: result.emi, primary: true },
    { label: "Total Interest", value: result.interest },
    { label: "Total Payment", value: result.total },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.07, duration: 0.3 }}
          className={`rounded-2xl border p-4 shadow-sm backdrop-blur-xl transition-all sm:p-5 ${
            card.primary
              ? "border-[#624BEB]/20 bg-gradient-to-br from-[#6D5DFB] to-[#4935D4] shadow-indigo-500/15"
              : "border-white/80 bg-white/65 hover:bg-white/90"
          }`}
        >
          <p className={`text-sm font-medium ${
            card.primary ? "text-white/80" : "text-[#71717A]"
          }`}>
            {card.label}
          </p>

          <h3 className={`mt-2 break-words text-xl font-bold tracking-tight tabular-nums sm:text-2xl ${
            card.primary ? "text-white" : "text-[#18181B]"
          }`}>
            {formatINR(card.value)}
          </h3>
        </motion.div>
      ))}
    </div>
  );
}
