import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <div className="empty-panel not-found">
        <span>404</span>
        <h1>Halaman tidak ditemukan</h1>
        <p>URL yang kamu buka tidak tersedia.</p>
        <Link to="/" className="button primary">Kembali ke dasbor</Link>
      </div>
    </div>
  )
}
