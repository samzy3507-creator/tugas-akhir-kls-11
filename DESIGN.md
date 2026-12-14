# DESIGN — Booknest

## Masalah dan pengguna
- Masalah: pelajar kesulitan mencatat status bacaan dan menemukan buku favorit.
- Pengguna utama: pelajar atau pembaca yang memiliki koleksi buku pribadi.
- Aksi utama: menambah, membuka, mengedit, menghapus, mencari, dan menandai buku favorit.

## Fitur
- Dashboard ringkas, statistik, dan grafik genre.
- Koleksi dinamis dengan pencarian dan filter genre/favorit.
- CRUD lokal dan penyimpanan `localStorage`.
- Detail buku berdasarkan ID, loading/error rekomendasi Open Library.
- Fitur unik: favorit dan filter favorit.

## Halaman dan routing
| Route | Isi | Aksi |
|---|---|---|
| `/` | Ringkasan dan grafik | Melihat statistik |
| `/explore` | Pencarian dan daftar | Filter dan buka detail |
| `/explore/:id` | Detail buku | Favorit dan menuju kelola |
| `/manage` | Form dan daftar lokal | Tambah, edit, hapus |
| `/about` | Tujuan dan pembuat | Membaca informasi |
| `*` | Halaman tidak ditemukan | Kembali ke dashboard |

Alur utama: buka koleksi -> tambah buku -> lihat detail -> edit -> refresh.

## Model data
- Entitas: buku.
- Field: `id`, `title`, `author`, `genre`, `status`, `favorite`, `pages`, `description`.
- Key localStorage: `booknest-books`.
- API: Open Library Search, digunakan pada panel rekomendasi dashboard.

## Komponen dan aliran state
- `App`: pemilik state koleksi melalui `useLocalStorage`.
- `BookForm`: controlled form, validasi, callback `onSave`.
- `BookCard`, `StatCard`, `SearchBar`, `StatusBadge`, `GenreChart`, `Navbar`: komponen reusable.
- `filter()` menyaring koleksi dan `find()` mencari detail berdasarkan ID.
- Statistik dan grafik dihitung ulang dari state buku.
