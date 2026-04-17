import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';

export default function Blog() {
  return (
    <div className="bg-light-bg text-text-on-light pt-32 pb-24 min-h-screen">
      <section className="container mx-auto px-6 mb-16 space-y-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif"
        >
          From the author's desk.
        </motion.h1>
        <p className="text-text-secondary-light italic text-lg">
          Thoughts on writing, reading, Nigeria, and the stories that stay with us.
        </p>
      </section>

      {/* Featured Post */}
      <section className="container mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-primary-gold/10 lg:flex"
        >
          <div className="lg:w-1/2 aspect-video lg:aspect-auto overflow-hidden">
            <img
              src={BLOG_POSTS[0].image}
              alt={BLOG_POSTS[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-12 lg:w-1/2 flex flex-col justify-center space-y-6">
            <span className="text-primary-gold text-xs uppercase tracking-widest font-bold">
              {BLOG_POSTS[0].category} · {BLOG_POSTS[0].readTime}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif group-hover:text-primary-gold transition-colors">
              {BLOG_POSTS[0].title}
            </h2>
            <p className="text-text-secondary-light text-lg leading-relaxed">
              {BLOG_POSTS[0].excerpt}
            </p>
            <button className="gold-pill self-start">Read More</button>
          </div>
        </motion.div>
      </section>

      {/* Grid */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.slice(1).map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group space-y-6"
            >
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg border border-primary-gold/5">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <span className="text-primary-gold text-[10px] uppercase tracking-widest font-bold">
                  {post.category} · {post.readTime}
                </span>
                <h3 className="text-2xl font-serif group-hover:text-primary-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-secondary-light text-sm leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <button className="text-primary-gold font-bold hover:underline">Read more →</button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-6 mt-32">
        <div className="bg-deep-bg text-text-on-dark rounded-3xl p-12 text-center space-y-8">
          <h2 className="text-4xl font-serif">Enjoyed this?</h2>
          <p className="text-text-secondary-dark max-w-xl mx-auto">
            New posts, book updates, and behind-the-scenes writing life — straight to your inbox.
          </p>
          <form className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-grow bg-surface-dark border border-border-gold rounded-full px-6 py-3 focus:outline-none focus:border-primary-gold"
              required
            />
            <button type="submit" className="gold-pill px-8 py-3 whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
