import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import LogOut from "../features/Authentication/LogOut";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const link = (to, label) => {
    const active = pathname === to;
    return (
      <Link
        to={to}
        onClick={() => setMenuOpen(false)}
        className={`text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200
          ${active
            ? 'bg-white/15 text-white shadow-sm'
            : 'text-white/60 hover:text-white hover:bg-white/10'
          }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="glass-dark sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="text-xl leading-none select-none">📓</span>
          <span
            className="font-hand font-bold text-2xl text-white group-hover:text-amber-300 transition-colors duration-300"
            style={{ letterSpacing: '-0.01em' }}
          >
            NoteTask
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {link('/', 'Home')}
          {link('/todos', 'My Todos')}
          <LogOut />
        </nav>

        {/* Mobile burger */}
        <button
          aria-label="Toggle menu"
          className="md:hidden text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition"
          onClick={() => setMenuOpen(v => !v)}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-1 border-t border-white/10 animate-slide-down">
          {link('/', 'Home')}
          {link('/todos', 'My Todos')}
          <LogOut />
        </div>
      )}
    </header>
  );
}