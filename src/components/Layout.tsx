import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import { ThemeProvider } from '../contexts/ThemeContext';
import { AuthProvider } from '../contexts/AuthContext';

export default function Layout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen flex flex-col relative overflow-x-hidden">
          <div className="grid-background" />
          <div className="vertical-label-artistic">ESTABLISHED IN NIGERIA — 2026</div>
          <Header />
          <main className="flex-grow relative z-10">
            <Outlet />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}
