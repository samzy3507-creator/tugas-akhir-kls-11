import { Search, X } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Cari judul atau penulis...' }) {
  return (
    <div className="search-box">
      <Search size={18} />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Cari buku"
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Hapus pencarian">
          <X size={16} />
        </button>
      )}
    </div>
  )
}
