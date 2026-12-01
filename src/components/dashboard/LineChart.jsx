/*import { Line } from 'react-chartjs-2'

const LineChart = ({month, monthAmount}) => {
  return (
    <div className='h-full rounded-xl m-2 p-2 tile'>
        <Line
            data={{
                labels: month.map((data) => String(data.name)),
                datasets: [
                { 
                    label:"Expense",
                    data: month.map((data) => Number(data.amount)),
                    backgroundColor: "#86B99A",
                }
                ]
            }}
            options={{
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }}
        />
    </div>
  )
}

export default LineChart
*/

import { Line } from 'react-chartjs-2'

const LineChart = ({month, monthAmount}) => {
  return (
    <div className='h-full rounded-xl m-2 p-2 tile'>
        <Line
            data={{
                labels: month.map((data) => String(data.name)),
                datasets: [
                { 
                    label:"Expense",
                    data: month.map((data) => Number(data.amount)),
                    //backgroundColor: "#86B99A",
                    borderColor: "#5F9878",
                    backgroundColor: "rgba(134, 185, 154, 0.2)",
                    pointBackgroundColor: "#5F9878",
                    pointBorderColor: "#FFFFFF",
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                }
                ]
            }}
            options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: "rgba(134, 185, 154, 0.15)"
                            }
                        }
                    }
                }}
        />
    </div>
  )
}

export default LineChart

/*
import { Line } from 'react-chartjs-2';

const LineChart = ({ month, monthAmount }) => {

    return (
        <div className="w-full h-full">
            <Line
                data={{
                    labels: month.map((data) => data.name),
                    datasets: [
                        {
                            label: "Monthly Expense",
                            data: monthAmount,
                            borderColor: "#5F9878",
                            backgroundColor: "rgba(134, 185, 154, 0.2)",
                            pointBackgroundColor: "#5F9878",
                            pointBorderColor: "#FFFFFF",
                            pointRadius: 5,
                            pointHoverRadius: 7,
                            borderWidth: 3,
                            tension: 0.4,
                            fill: true
                        }
                    ]
                }}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                display: false
                            }
                        },
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: "rgba(134, 185, 154, 0.15)"
                            }
                        }
                    }
                }}
            />
        </div>
    );
};

export default LineChart;
*/