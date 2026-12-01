
import { Pie } from 'react-chartjs-2';

const PieChart = ({ arr }) => {
  return (
    <div className='w-1/3 rounded-2xl p-2 tile m-2 flex flex-col'>
        <div className="mb-2 px-5 pt-4">
            <h2 className="text-xl font-bold text-brand-300">
                Category Breakdown
            </h2>

            <p className="text-sm text-card-foreground mt-1">
                See how your expenses are distributed across different categories.
            </p>
        </div>
        <div className="flex-1 min-h-0 relative w-full bg-background dark:bg-card rounded-2xl px-2 my-2">
            <Pie
                data={{
                    labels: arr.map((data) => data.name),
                    datasets: [{
                        label: "Revenue",
                        data: arr.map((data) => Number(data.amount)),
                        backgroundColor: [
                            'rgba(255, 99, 132)',
                            'rgba(255, 159, 64)',
                            'rgba(255, 205, 86)',
                            'rgba(75, 192, 192)',
                            'rgba(54, 162, 235)',
                            'rgba(153, 102, 255)',
                            'rgba(201, 203, 207)'
                        ],
                    }]
                }}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: "bottom",
                            labels: {
                                usePointStyle: true,
                                pointStyle: "circle",
                                padding: 20,
                                boxWidth: 10,
                                boxHeight: 10,
                                font: {
                                    size: 12,
                                    weight: "500"
                                }
                            }
                        }
                    }
                }}
            />
        </div>
    </div>
  );
};

export default PieChart;
