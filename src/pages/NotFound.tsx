import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-deep-bg text-text-on-dark px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <h1 className="text-8xl md:text-9xl font-serif text-primary-gold">404</h1>
        <h2 className="text-3xl md:text-4xl font-serif">This page is as missing as Janet Uzor.</h2>
        <p className="text-text-secondary-dark max-w-md mx-auto">
          The mystery you're looking for isn't here. Let's get you back to the beginning.
        </p>
        <Link to="/" className="gold-pill inline-block">
          Back to Homepage
        </Link>
      </motion.div>
    </div>
  );
}
