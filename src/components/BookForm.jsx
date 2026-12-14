import { useState } from 'react'

const emptyBook = {
  title: '',
  author: '',
  genre: 'Fiksi',
  status: 'Ingin dibaca',
  pages: '',
  description: '',
  favorite: false,
}

export default function BookForm({ initialBook, onSave, onCancel }) {
  const [form, setForm] = useState(() => (
    initialBook
      ? { ...initialBook, pages: String(initialBook.pages) }
      : emptyBook
  ))
  const [errors, setErrors] = useState({})

  const update = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.title.trim()) nextErrors.title = 'Judul wajib diisi.'
    if (!form.author.trim()) nextErrors.author = 'Penulis wajib diisi.'
    if (!form.pages || Number(form.pages) < 1) nextErrors.pages = 'Jumlah halaman minimal 1.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    onSave({
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      description: form.description.trim(),
      pages: Number(form.pages),
    })
  }

  return (
    <form className="book-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label>
          Judul buku
          <input name="title" value={form.title} onChange={update} placeholder="Contoh: Negeri 5 Menara" />
          {errors.title && <small className="form-error">{errors.title}</small>}
        </label>
        <label>
          Penulis
          <input name="author" value={form.author} onChange={update} placeholder="Nama penulis" />
          {errors.author && <small className="form-error">{errors.author}</small>}
        </label>
        <label>
          Genre
          <select name="genre" value={form.genre} onChange={update}>
            <option>Fiksi</option>
            <option>Roman</option>
            <option>Fantasi</option>
            <option>Pengembangan Diri</option>
            <option>Sejarah</option>
          </select>
        </label>
        <label>
          Status baca
          <select name="status" value={form.status} onChange={update}>
            <option>Ingin dibaca</option>
            <option>Sedang dibaca</option>
            <option>Selesai</option>
          </select>
        </label>
        <label>
          Jumlah halaman
          <input name="pages" type="number" min="1" value={form.pages} onChange={update} />
          {errors.pages && <small className="form-error">{errors.pages}</small>}
        </label>
        <label className="checkbox-label">
          <input name="favorite" type="checkbox" checked={form.favorite} onChange={update} />
          Simpan sebagai favorit
        </label>
      </div>
      <label>
        Catatan / deskripsi
        <textarea name="description" value={form.description} onChange={update} rows="4" placeholder="Ringkasan singkat buku..." />
      </label>
      <div className="form-actions">
        {onCancel && <button type="button" className="button secondary" onClick={onCancel}>Batal</button>}
        <button type="submit" className="button primary">{initialBook ? 'Simpan Perubahan' : 'Tambah Buku'}</button>
      </div>
    </form>
  )
}
