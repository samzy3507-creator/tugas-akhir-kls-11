import { BookOpen, Heart, LayoutDashboard, Library, Plus, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dasbor', icon: LayoutDashboard },
  { to: '/explore', label: 'Koleksi', icon: Library },
  { to: '/manage', label: 'Kelola', icon: Plus },
  { to: '/about', label: 'Tentang', icon: UserRound },
]

export default function Navbar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand" aria-label="Beranda Booknest">
        <span className="brand-mark"><BookOpen size={22} /></span>
        <span>Booknest</span>
      </NavLink>

      <nav className="nav-links" aria-label="Navigasi utama">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-note">
        <Heart size={17} />
        <div>
          <strong>Favorit</strong>
          <span>Temukan buku pilihanmu</span>
        </div>
      </div>
    </aside>
  )
}
