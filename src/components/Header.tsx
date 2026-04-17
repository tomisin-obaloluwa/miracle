import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, User, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Books', path: '/books' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Events & Bookings', path: '/bookings' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-deep-bg/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tight text-primary-gold">
          MIRACLE EMEKA-NKWOR
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-[10px] font-bold uppercase tracking-[2px] transition-all duration-300 hover:opacity-100',
                location.pathname === link.path ? 'opacity-100 underline underline-offset-8' : 'opacity-60'
              )}
            >
              {link.name}
            </Link>
          ))}
          
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-border-gold transition-colors rounded-full"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <div className="flex items-center space-x-6">
              <span className="text-[10px] font-bold uppercase tracking-[2px] opacity-60">
                {user.email?.split('@')[0]}
              </span>
              <button
                onClick={() => logout()}
                className="p-2 hover:bg-border-gold transition-colors rounded-full text-text-on-dark opacity-60 hover:opacity-100"
                title="Log Out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-[10px] font-bold uppercase tracking-[2px] opacity-60 hover:opacity-100 transition-opacity"
            >
              Login
            </Link>
          )}

          <Link to="/books" className="gold-pill">
            Get the Book
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-deep-bg z-40 flex flex-col items-center justify-center space-y-8 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-2xl font-serif text-text-on-dark hover:text-primary-gold"
            >
              {link.name}
            </Link>
          ))}
          
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-4 text-xl font-serif text-text-on-dark"
          >
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>

          {user ? (
            <>
              <div className="text-xl font-serif text-text-on-dark opacity-60">
                {user.email}
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsMobileMenuOpen(false);
                }}
                className="text-2xl font-serif text-text-on-dark hover:text-primary-gold flex items-center space-x-3"
              >
                <span>Log Out</span>
                <LogOut size={24} />
              </button>
            </>
          ) : (
            <Link 
              to="/login" 
              className="text-2xl font-serif text-text-on-dark hover:text-primary-gold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Login
            </Link>
          )}

          <Link to="/books" className="gold-pill text-xl" onClick={() => setIsMobileMenuOpen(false)}>
            Get the Book
          </Link>
        </div>
      )}
    </header>
  );
}
