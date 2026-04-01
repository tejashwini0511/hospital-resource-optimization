import React  from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './predic.css';
import { BackButton } from '../back/Back';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const MedicinePrediction = () => {
  // Sample medicine data
  const medicineData = [
    { name: 'Paracetamol', total: 1000, used: 650 },
    { name: 'Amoxicillin', total: 500, used: 320 },
    { name: 'Ibuprofen', total: 800, used: 420 },
    { name: 'Omeprazole', total: 300, used: 150 },
    { name: 'Cetirizine', total: 600, used: 280 },
  ];

  const chartData = {
    labels: medicineData.map(med => med.name),
    datasets: [
      {
        label: 'Total Stock',
        data: medicineData.map(med => med.total),
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
      {
        label: 'Used',
        data: medicineData.map(med => med.used),
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      }
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Medicine Stock Overview',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Quantity'
        }
      }
    }
  };

  return (
    <div className="medicine-chart-container">
      
      <h2 className='medicine-title'> <BackButton/> Medicine Stock Analysis</h2>

      <div className="chart-wrapper">
        <Bar options={options} data={chartData} />
      </div>
      
      {/* Optional: Display medicine data in table format */}
      <table className="medicine-table">
        <thead>
          <tr>
            <th>Medicine Name</th>
            <th>Total Stock</th>
            <th>Used</th>
            <th>Remaining</th>
          </tr>
        </thead>
        <tbody>
          {medicineData.map((medicine) => (
            <tr key={medicine.name}>
              <td>{medicine.name}</td>
              <td>{medicine.total}</td>
              <td>{medicine.used}</td>
              <td>{medicine.total - medicine.used}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
