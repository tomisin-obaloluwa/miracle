import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Book } from '../types';
import { motion } from 'motion/react';

interface BookCardProps {
  book: Book;
  featured?: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({ book, featured }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group relative artistic-card overflow-hidden transition-all duration-500 ${featured ? 'md:flex' : ''}`}
    >
      {/* Badge */}
      {(book.isBestseller || book.isNew) && (
        <div className="absolute top-4 left-4 z-10">
          <span className={`px-3 py-1 text-[10px] uppercase tracking-widest font-black ${book.isBestseller ? 'bg-accent-neon text-black' : 'bg-white text-black'}`}>
            {book.isBestseller ? '✦ Bestseller' : 'New Release'}
          </span>
        </div>
      )}

      {/* Image */}
      <div className={`relative overflow-hidden ${featured ? 'md:w-1/2 aspect-[2/3]' : 'aspect-[2/3]'}`}>
        <img
          src={book.coverImage}
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className={`p-8 flex flex-col justify-center ${featured ? 'md:w-1/2' : ''}`}>
        <div className="flex items-center space-x-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < Math.floor(book.rating) ? 'fill-accent-neon text-accent-neon' : 'text-white/20'}
            />
          ))}
          <span className="text-xs text-text-secondary-dark ml-2">{book.rating}</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-serif mb-4 group-hover:text-primary-gold transition-colors">
          {book.title}
        </h3>
        
        <p className="text-text-secondary-dark text-sm leading-relaxed mb-8">
          {book.synopsis}
        </p>

        <div className="flex flex-wrap gap-4 mt-auto">
          <Link to={`/books#${book.id}`} className="gold-pill text-sm">
            Buy Now
          </Link>
          <Link to={`/books#${book.id}`} className="outline-gold text-sm">
            Learn More
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
