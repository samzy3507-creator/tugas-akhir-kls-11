export default function About() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Tentang</p>
          <h1>Booknest</h1>
          <p>Aplikasi perpustakaan pribadi untuk mencatat perjalanan membacamu.</p>
        </div>
      </header>
      <section className="about-grid">
        <article className="panel">
          <p className="eyebrow">Tujuan</p>
          <h2>Membaca lebih teratur</h2>
          <p>Booknest membantu pelajar mencatat buku, status baca, favorit, dan kemajuan koleksi dalam satu tempat.</p>
        </article>
        <article className="panel">
          <p className="eyebrow">Pembuat</p>
          <h2>Santri Kelas 11</h2>
          <p>Dibuat sebagai proyek akhir React dengan fokus pada CRUD, pencarian, visualisasi data, dan penyimpanan lokal.</p>
        </article>
        <article className="panel">
          <p className="eyebrow">Privasi</p>
          <h2>Data tetap di browser</h2>
          <p>Perubahan koleksi disimpan pada <code>localStorage</code>. Tidak ada akun, password, atau database eksternal.</p>
        </article>
      </section>
    </div>
  )
}
