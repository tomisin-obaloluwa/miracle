import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-deep-bg border-t border-white/10 py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-black tracking-tighter uppercase text-white">
              MIRACLE_EMEKA_NKWOR
            </Link>
            <p className="text-text-secondary-dark text-[10px] uppercase tracking-[2px]">
              Nigeria's mystery thriller author 🇳🇬
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-12">
            <Link to="/books" className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark hover:text-accent-neon">Books</Link>
            <Link to="/about" className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark hover:text-accent-neon">About</Link>
            <Link to="/blog" className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark hover:text-accent-neon">Blog</Link>
            <Link to="/bookings" className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark hover:text-accent-neon">Events & Bookings</Link>
            <Link to="/contact" className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark hover:text-accent-neon">Contact</Link>
          </div>

          {/* Social & Contact */}
          <div className="space-y-8">
            <div className="flex space-x-6">
              <a href="#" className="text-text-secondary-dark hover:text-accent-neon transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-text-secondary-dark hover:text-accent-neon transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="mailto:hello@miracleenkwor.com" className="text-text-secondary-dark hover:text-accent-neon transition-colors">
                <Mail size={18} />
              </a>
            </div>
            <p className="text-[9px] text-text-secondary-dark uppercase tracking-[2px] opacity-40">
              © {new Date().getFullYear()} MIRACLE EMEKA-NKWOR. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
