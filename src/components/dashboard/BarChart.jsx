
import { Bar } from 'react-chartjs-2';

const BarChart = ({ newArr }) => {
  return (
    <div className="h-[85%] mt-4 rounded-xl p-3">

      <h3 className="text-lg font-semibold text-gray-700 mb-3">
        Category-wise Expenses
      </h3>

      <div className="h-[85%]">
        <Bar
          data={{
            labels: newArr.map((data) => data.name),
            datasets: [{
              label: "Expense",
              data: newArr.map((data) => Number(data.amount)),
              backgroundColor: [
                "#74C476",
                "#41AB5D",
                "#A1D99B",
                "#86B99A",
                "#C7E9C0",
                "#2E8B57"
              ],
              borderRadius: 8,
              borderSkipped: false,
              barThickness: 35
            }]
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                callbacks: {
                  label: (context) => ` ₹${context.raw}`
                }
              }
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: { color: "#6B7280" }
              },
              y: {
                beginAtZero: true,
                grid: { color: "rgba(107, 114, 128, 0.12)" },
                ticks: { color: "#6B7280" }
              }
            }
          }}
        />
      </div>
    </div>
  );
};

export default BarChart;
