
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { formatINR } from "../utils/currency";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function EmiChart({ result }) {
  const data = {
    labels: ["Principal Amount", "Total Interest"],
    datasets: [{
      data: [Number(result.principal), Number(result.interest)],
      backgroundColor: ["#624BEB", "#22C55E"],
      borderColor: "#ffffff",
      borderWidth: 3,
      hoverOffset: 7,
      borderRadius: 5,
      spacing: 3,
    }],
  };

  return (
    <div className="mx-auto w-full max-w-sm">
      <h3 className="mb-6 text-center text-lg font-semibold tracking-tight text-[#18181B]">
        Payment Breakdown
      </h3>

      <div
        role="img"
        aria-label={`Principal ${formatINR(result.principal)} and interest ${formatINR(result.interest)}.`}
      >
        <Doughnut
          data={data}
          aria-hidden="true"
          options={{
            responsive: true,
            maintainAspectRatio: true,
            cutout: "76%",
            animation: { duration: 700 },
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  color: "#52525B",
                  padding: 20,
                  usePointStyle: true,
                  pointStyle: "circle",
                  boxWidth: 8,
                  font: { size: 12, weight: "500" },
                },
              },
              tooltip: {
                backgroundColor: "rgba(255,255,255,0.95)",
                titleColor: "#18181B",
                bodyColor: "#52525B",
                borderColor: "#E4E4E7",
                borderWidth: 1,
                padding: 12,
                cornerRadius: 12,
                callbacks: {
                  label: ({ label, raw }) =>
                    `${label}: ${formatINR(raw)}`,
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}
