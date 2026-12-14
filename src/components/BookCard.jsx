import { Heart, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function BookCard({ book, onToggleFavorite }) {
  return (
    <article className="book-card">
      <div className={`book-cover cover-${book.id.slice(-1)}`}>
        <span>{book.title.slice(0, 1)}</span>
      </div>
      <button
        type="button"
        className={`favorite-button ${book.favorite ? 'selected' : ''}`}
        onClick={() => onToggleFavorite(book.id)}
        aria-label={book.favorite ? 'Hapus dari favorit' : 'Tambah ke favorit'}
      >
        <Heart size={17} fill={book.favorite ? 'currentColor' : 'none'} />
      </button>
      <div className="book-info">
        <span className="genre-label">{book.genre}</span>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <div className="book-card-footer">
          <StatusBadge status={book.status} />
          <Link to={`/explore/${book.id}`} className="icon-link" aria-label={`Lihat ${book.title}`}>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  )
}
