import { useMemo, useState } from 'react'
import SearchBar from '../components/SearchBar'
import BookCard from '../components/BookCard'

export default function Explore({ books, onToggleFavorite }) {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('Semua')
  const [onlyFavorite, setOnlyFavorite] = useState(false)

  const genres = ['Semua', ...new Set(books.map((book) => book.genre))]
  const visibleBooks = useMemo(() => books.filter((book) => {
    const matchesQuery = `${book.title} ${book.author}`.toLowerCase().includes(query.toLowerCase())
    const matchesGenre = genre === 'Semua' || book.genre === genre
    const matchesFavorite = !onlyFavorite || book.favorite
    return matchesQuery && matchesGenre && matchesFavorite
  }), [books, query, genre, onlyFavorite])

  const reset = () => {
    setQuery('')
    setGenre('Semua')
    setOnlyFavorite(false)
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Direktori</p>
          <h1>Jelajahi koleksi</h1>
          <p>Temukan buku berdasarkan judul, penulis, atau genre.</p>
        </div>
      </header>

      <section className="explore-toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <select value={genre} onChange={(event) => setGenre(event.target.value)} aria-label="Filter genre">
          {genres.map((item) => <option key={item}>{item}</option>)}
        </select>
        <button type="button" className={`filter-button ${onlyFavorite ? 'active' : ''}`} onClick={() => setOnlyFavorite((value) => !value)}>
          Favorit saja
        </button>
        <button type="button" className="button secondary" onClick={reset}>Reset</button>
      </section>

      <p className="result-count">{visibleBooks.length} buku ditemukan</p>
      {visibleBooks.length ? (
        <div className="book-grid">{visibleBooks.map((book) => (
          <BookCard key={book.id} book={book} onToggleFavorite={onToggleFavorite} />
        ))}</div>
      ) : (
        <div className="empty-panel">
          <h2>Tidak ada buku ditemukan</h2>
          <p>Coba ubah kata pencarian atau filter yang dipilih.</p>
          <button type="button" className="button primary" onClick={reset}>Tampilkan semua buku</button>
        </div>
      )}
    </div>
  )
}
