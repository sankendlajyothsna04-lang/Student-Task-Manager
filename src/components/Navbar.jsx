import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  BookOpen,
  CheckSquare,
  Info,
  LayoutDashboard,
  ListTodo,
  PlusCircle,
  Menu,
  X,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/tasks', label: 'All Tasks', icon: ListTodo },
    { to: '/add-task', label: 'Add Task', icon: PlusCircle },
    { to: '/completed', label: 'Completed', icon: CheckSquare },
    { to: '/about', label: 'About', icon: Info },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="mobile-topbar">
        <Link to="/" className="mobile-brand" onClick={closeMenu}>
          <span className="mobile-brand-icon">
            <BookOpen size={17} />
          </span>
          <span>Student Task Manager</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <div
        className={`sidebar-overlay ${menuOpen ? 'open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <BookOpen size={20} />
          </div>
          <div className="brand-text">
            <Link to="/" className="brand-link" onClick={closeMenu}>
              Student Task
            </Link>
            <span className="brand-tagline">Productivity Hub</span>
          </div>
        </div>

        <div className="sidebar-section-label">Menu</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={closeMenu}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span className="sidebar-link-icon">
                <Icon size={18} />
              </span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="sidebar-footer-badge">
            <Sparkles size={12} /> Stay Focused
          </span>
          <div className="sidebar-footer-title">Plan your week</div>
          <p className="sidebar-footer-text">
            Keep assignments, exams, and project deadlines organized in one place.
          </p>
          <Link to="/add-task" className="sidebar-footer-cta" onClick={closeMenu}>
            New Task <ArrowRight size={14} />
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
