import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function GenreChart({ books }) {
  const totals = books.reduce((result, book) => {
    result[book.genre] = (result[book.genre] || 0) + 1
    return result
  }, {})
  const entries = Object.entries(totals)
  const data = {
    labels: entries.map(([genre]) => genre),
    datasets: [{
      label: 'Jumlah buku',
      data: entries.map(([, count]) => count),
      backgroundColor: '#86a879',
      borderRadius: 6,
      barThickness: 28,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#7b887f', font: { size: 11 } } },
      y: { beginAtZero: true, ticks: { precision: 0, color: '#9aa49e' }, grid: { color: '#edf0e9' } },
    },
  }

  return <div className="chartjs-wrap" role="img" aria-label="Grafik jumlah buku berdasarkan genre"><Bar data={data} options={options} /></div>
}
