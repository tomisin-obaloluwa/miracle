import { motion } from 'motion/react';
import { ArrowRight, Star, BookOpen, MapPin, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOKS } from '../constants';
import { BookCard } from '../components/BookCard';
import NewsletterForm from '../components/NewsletterForm';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <span className="text-accent-neon text-[10px] uppercase tracking-[4px] font-bold opacity-60">
                Nigeria's mystery thriller author
              </span>
              <h1 className="hero-title-artistic">
                Stories<br />
                <span className="hero-title-outlined">That Keep</span><br />
                You Up
              </h1>
            </div>
            
            <p className="text-text-secondary-dark text-lg md:text-xl max-w-md font-light leading-relaxed">
              Bestselling author Miracle Emeka-Nkwor writes heart-racing mystery thrillers set in the heart of Nigeria — for readers who demand more than a good plot. They demand truth.
            </p>

            <div className="flex flex-wrap gap-8 pt-4 items-center">
              <Link to="/books" className="gold-pill px-10 py-5 text-sm">
                Explore Her Books
              </Link>
              <Link to="/about" className="cta-circle-artistic">
                Meet<br />Miracle
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 artistic-card p-8 group">
              <div className="absolute -top-4 -right-4 bg-accent-neon text-black px-4 py-1 text-[10px] font-black tracking-widest uppercase">
                ✦ Bestseller
              </div>
              <img
                src={BOOKS[0].coverImage}
                alt="Featured Book"
                className="shadow-2xl mb-8 w-full aspect-[2/3] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-accent-neon text-accent-neon" />)}
                </div>
                <h3 className="text-2xl">{BOOKS[0].title}</h3>
                <p className="text-text-secondary-dark text-[10px] uppercase tracking-widest">Available now · Mystery Thriller</p>
              </div>
            </div>
            {/* Accent Block */}
            <div className="absolute -top-20 -right-20 w-[400px] h-[500px] accent-block-artistic -z-10 opacity-40" />
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-deep-bg border-y border-white/10 py-16 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Bestselling Author', sub: 'What Happened to Janet Uzor?' },
              { label: 'Growing Fast', sub: 'Boys Will Be Boys — rising since March 2026' },
              { label: 'Young Adult Readers', sub: "Written for Nigeria's boldest generation" },
              { label: 'More Coming', sub: 'New titles currently in progress' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col space-y-2 border-l border-accent-neon pl-6 first:border-0">
                <span className="text-white font-bold text-xl tracking-tighter uppercase">{item.label}</span>
                <span className="text-text-secondary-dark text-[10px] uppercase tracking-[2px]">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section className="py-32 bg-deep-bg relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-24 space-y-6">
            <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">Two mysteries.<br /><span className="text-accent-neon">Countless nights.</span></h2>
            <p className="text-text-secondary-dark text-xl font-light italic">Every book is a question that demands to be answered.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {BOOKS.map((book) => (
              <BookCard key={book.id} book={book} featured />
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-32 bg-white text-black relative z-10">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://picsum.photos/seed/author/800/1000"
              alt="Miracle Emeka-Nkwor"
              className="shadow-[40px_40px_0px_#00FF55] grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="space-y-12">
            <h2 className="text-7xl font-black tracking-tighter uppercase leading-none">Meet<br />Miracle.</h2>
            <div className="space-y-8 text-black/70 text-xl font-light leading-relaxed">
              <p>
                Miracle Emeka-Nkwor writes stories about the Nigeria she knows — its secrets, its pressures, its people.
              </p>
              <p>
                She writes for the young adults who deserve to see themselves at the center of something thrilling, and the questions that keep even the wisest people up at night.
              </p>
            </div>
            <Link to="/about" className="cta-circle-artistic !border-black/20 !text-black hover:!bg-black hover:!text-white">
              Read Her<br />Story
            </Link>
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="py-32 bg-deep-bg border-t border-white/10 relative z-10">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-24 space-y-6">
            <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">Stories with<br /><span className="text-accent-neon">Something to say.</span></h2>
            <p className="text-text-secondary-dark text-xl font-light italic">Beneath every twist is a truth worth sitting with.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: <BookOpen className="text-accent-neon" size={32} />,
                title: 'Gripping suspense',
                body: 'Page-turning plots that build tension with every chapter. You won\'t see the ending coming — and you won\'t want it to stop.'
              },
              {
                icon: <MapPin className="text-accent-neon" size={32} />,
                title: 'Proudly Nigerian',
                body: 'Settings, voices, and experiences that are authentic to Nigerian life — vivid, specific, and deeply human.'
              },
              {
                icon: <Scale className="text-accent-neon" size={32} />,
                title: 'Moral depth',
                body: 'Every story wrestles with real questions: about choices, about character, about the kind of person you actually want to be.'
              }
            ].map((theme, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="artistic-card p-10 space-y-8"
              >
                <div className="bg-accent-neon/10 w-20 h-20 flex items-center justify-center">
                  {theme.icon}
                </div>
                <h3 className="text-3xl font-bold uppercase tracking-tighter">{theme.title}</h3>
                <p className="text-text-secondary-dark text-sm leading-relaxed font-light">{theme.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-deep-bg border-t border-white/10 relative overflow-hidden z-10">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="text-8xl font-black tracking-tighter uppercase leading-none">The next mystery<br /><span className="text-accent-neon hero-title-outlined">is being written.</span></h2>
            <p className="text-text-secondary-dark text-2xl font-light max-w-2xl mx-auto">
              Join Miracle's readers and be first to hear about new releases, events, and behind-the-scenes updates.
            </p>
            <div className="max-w-md mx-auto">
              <NewsletterForm />
            </div>
            <p className="text-[10px] text-text-secondary-dark uppercase tracking-[2px]">No spam. Just stories. Unsubscribe anytime.</p>
          </div>
        </div>
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent-neon/5 blur-[120px] -z-10" />
      </section>
    </div>
  );
}
