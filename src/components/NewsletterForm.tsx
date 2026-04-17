import React, { useState } from 'react';
import { motion } from 'motion/react';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const docRef = doc(collection(db, 'newsletter'), email.toLowerCase());
      await setDoc(docRef, {
        email: email.toLowerCase(),
        subscribedAt: serverTimestamp()
      });
      
      setStatus('success');
      setEmail('');
    } catch (error) {
      console.error('Newsletter error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-accent-green/10 border border-accent-green p-6 rounded-2xl text-center"
        >
          <p className="text-accent-green-light font-medium">You're in. Watch your inbox for the next story.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="YOUR@EMAIL.COM"
            className="flex-grow bg-transparent border border-white/20 px-8 py-5 focus:outline-none focus:border-accent-neon transition-colors text-xs tracking-widest uppercase font-bold"
            required
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            className="bg-accent-neon text-black px-12 py-5 text-xs font-black uppercase tracking-widest whitespace-nowrap disabled:opacity-50 hover:bg-white transition-colors"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'JOINING...' : 'JOIN NOW'}
          </button>
        </form>
      )}
    </div>
  );
}
