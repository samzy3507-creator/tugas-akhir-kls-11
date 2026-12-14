import { ArrowLeft, Heart, Pencil } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'

export default function Detail({ books, onToggleFavorite }) {
  const { id } = useParams()
  const book = books.find((item) => item.id === id)

  if (!book) {
    return (
      <div className="page">
        <div className="empty-panel">
          <h1>Buku tidak ditemukan</h1>
          <p>ID <strong>{id}</strong> tidak ada dalam koleksi.</p>
          <Link className="button primary" to="/explore">Kembali ke koleksi</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <Link className="back-link" to="/explore"><ArrowLeft size={17} /> Kembali</Link>
      <article className="detail-layout">
        <div className={`detail-cover cover-${book.id.slice(-1)}`}><span>{book.title.slice(0, 1)}</span></div>
        <div className="detail-content">
          <div className="detail-actions">
            <StatusBadge status={book.status} />
            <div>
              <button type="button" className={`favorite-button standalone ${book.favorite ? 'selected' : ''}`} onClick={() => onToggleFavorite(book.id)}>
                <Heart size={17} fill={book.favorite ? 'currentColor' : 'none'} /> Favorit
              </button>
              <Link className="button secondary" to={`/manage?edit=${book.id}`}><Pencil size={16} /> Kelola</Link>
            </div>
          </div>
          <p className="eyebrow">{book.genre}</p>
          <h1>{book.title}</h1>
          <p className="detail-author">oleh {book.author}</p>
          <dl className="detail-meta">
            <div><dt>Status</dt><dd>{book.status}</dd></div>
            <div><dt>Halaman</dt><dd>{book.pages} halaman</dd></div>
            <div><dt>Genre</dt><dd>{book.genre}</dd></div>
          </dl>
          <h2>Ringkasan</h2>
          <p className="detail-description">{book.description || 'Belum ada deskripsi untuk buku ini.'}</p>
        </div>
      </article>
    </div>
  )
}
