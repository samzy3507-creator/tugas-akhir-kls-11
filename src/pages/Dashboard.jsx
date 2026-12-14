import { useEffect, useState } from 'react'
import { BookOpen, Heart, CheckCircle2, Clock3, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import GenreChart from '../components/GenreChart'
import BookCard from '../components/BookCard'

export default function Dashboard({ books, onToggleFavorite }) {
  const [recommendations, setRecommendations] = useState([])
  const [apiState, setApiState] = useState('loading')

  useEffect(() => {
    let active = true
    fetch('https://openlibrary.org/search.json?title=fantasy&fields=key,title,author_name&limit=3')
      .then((response) => {
        if (!response.ok) throw new Error('Gagal mengambil rekomendasi')
        return response.json()
      })
      .then((data) => {
        if (active) {
          setRecommendations(data.docs || [])
          setApiState('success')
        }
      })
      .catch(() => {
        if (active) setApiState('error')
      })
    return () => { active = false }
  }, [])

  const completed = books.filter((book) => book.status === 'Selesai').length
  const reading = books.filter((book) => book.status === 'Sedang dibaca').length
  const favorites = books.filter((book) => book.favorite).length

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Beranda</p>
          <h1>Selamat datang kembali</h1>
          <p>Koleksi bacaanmu hari ini.</p>
        </div>
        <Link to="/manage" className="button primary">Tambah buku</Link>
      </header>

      <section className="stats-grid" aria-label="Ringkasan koleksi">
        <StatCard label="Total buku" value={books.length} icon={BookOpen} trend="Dalam koleksi" />
        <StatCard label="Sedang dibaca" value={reading} icon={Clock3} tone="blue" trend="Aktif dibaca" />
        <StatCard label="Selesai" value={completed} icon={CheckCircle2} tone="green" trend="Sudah tamat" />
        <StatCard label="Favorit" value={favorites} icon={Heart} tone="pink" trend="Buku pilihan" />
      </section>

      <section className="dashboard-grid">
        <article className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Statistik</p>
              <h2>Buku berdasarkan genre</h2>
            </div>
          </div>
          {books.length ? <GenreChart books={books} /> : <p className="empty-state">Belum ada data grafik.</p>}
        </article>

        <article className="panel recommendation-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Inspirasi</p>
              <h2>Rekomendasi API</h2>
            </div>
          </div>
          {apiState === 'loading' && <p className="loading-state">Memuat rekomendasi...</p>}
          {apiState === 'error' && <p className="error-state">Rekomendasi gagal dimuat. Koleksi tetap dapat digunakan.</p>}
          {apiState === 'success' && (
            <div className="recommendations">
              {recommendations.map((book) => (
                <div className="recommendation" key={book.key}>
                  <div className="recommendation-mark">B</div>
                  <div>
                    <strong>{book.title}</strong>
                    <span>{book.author_name?.join(', ') || 'Penulis tidak tersedia'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>

      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Koleksi</p>
            <h2>Buku terbaru</h2>
          </div>
          <Link className="text-link" to="/explore">Lihat semua <ArrowRight size={16} /></Link>
        </div>
        <div className="book-grid">
          {books.slice(0, 3).map((book) => (
            <BookCard key={book.id} book={book} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      </section>
    </div>
  )
}
