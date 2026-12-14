import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import { initialBooks } from './data/books'
import { useLocalStorage } from './hooks/useLocalStorage'
import Dashboard from './pages/Dashboard'
import Explore from './pages/Explore'
import Detail from './pages/Detail'
import Manage from './pages/Manage'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  const [books, setBooks] = useLocalStorage('booknest-books', initialBooks)

  const createBook = (book) => setBooks((current) => [book, ...current])
  const updateBook = (book) => setBooks((current) => current.map((item) => item.id === book.id ? book : item))
  const deleteBook = (id) => setBooks((current) => current.filter((item) => item.id !== id))
  const toggleFavorite = (id) => setBooks((current) => current.map((item) => item.id === id ? { ...item, favorite: !item.favorite } : item))

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard books={books} onToggleFavorite={toggleFavorite} />} />
          <Route path="/explore" element={<Explore books={books} onToggleFavorite={toggleFavorite} />} />
          <Route path="/explore/:id" element={<Detail books={books} onToggleFavorite={toggleFavorite} />} />
          <Route path="/manage" element={<Manage books={books} onCreate={createBook} onUpdate={updateBook} onDelete={deleteBook} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
