import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import BookForm from '../components/BookForm'
import StatusBadge from '../components/StatusBadge'

export default function Manage({ books, onCreate, onUpdate, onDelete }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const editId = searchParams.get('edit')
  const [editing, setEditing] = useState(() => books.find((book) => book.id === editId) || null)
  const [formResetKey, setFormResetKey] = useState(0)

  const save = (book) => {
    if (editing) {
      onUpdate({ ...book, id: editing.id })
      setEditing(null)
      setSearchParams({})
      setFormResetKey((value) => value + 1)
    } else {
      onCreate({
        ...book,
        id: `b${Date.now().toString(36)}${Math.floor(Math.random() * 100)}`,
      })
      setFormResetKey((value) => value + 1)
    }
  }

  const remove = (book) => {
    if (window.confirm(`Hapus "${book.title}" dari koleksi?`)) {
      onDelete(book.id)
      if (editing?.id === book.id) cancelEditing()
    }
  }

  const startEditing = (book) => {
    setEditing(book)
    setSearchParams({ edit: book.id })
  }

  const cancelEditing = () => {
    setEditing(null)
    setSearchParams({})
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Pengelolaan</p>
          <h1>{editing ? 'Edit buku' : 'Tambah buku baru'}</h1>
          <p>{editing ? `Mengubah ${editing.title}` : 'Masukkan buku ke dalam koleksimu.'}</p>
        </div>
        {editing && <button type="button" className="button secondary" onClick={cancelEditing}>Batal edit</button>}
      </header>

      <div className="manage-layout">
        <section className="panel form-panel">
          <BookForm
            key={editing ? `edit-${editing.id}` : `new-${formResetKey}`}
            initialBook={editing}
            onSave={save}
            onCancel={editing ? cancelEditing : null}
          />
        </section>

        <section className="panel manage-list-panel">
          <div className="panel-heading"><h2>Daftar lokal</h2><span>{books.length} buku</span></div>
          {books.length ? (
            <div className="manage-list">
              {books.map((book) => (
                <article className="manage-row" key={book.id}>
                  <div className={`mini-cover cover-${book.id.slice(-1)}`}>{book.title.slice(0, 1)}</div>
                  <div className="manage-row-info">
                    <strong>{book.title}</strong>
                    <span>{book.author}</span>
                    <StatusBadge status={book.status} />
                  </div>
                  <div className="manage-actions">
                    <button type="button" onClick={() => startEditing(book)} aria-label={`Edit ${book.title}`}><Pencil size={16} /></button>
                    <button type="button" className="danger" onClick={() => remove(book)} aria-label={`Hapus ${book.title}`}><Trash2 size={16} /></button>
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="empty-state">Belum ada buku yang tersimpan.</p>}
        </section>
      </div>
    </div>
  )
}
