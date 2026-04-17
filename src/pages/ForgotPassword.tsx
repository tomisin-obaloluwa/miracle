import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await resetPassword(email);
      setMessage('Check your inbox for further instructions.');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="artistic-card w-full max-w-md p-10 space-y-8"
      >
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-black tracking-tighter uppercase">Reset Password</h1>
          <p className="text-text-secondary-dark text-sm uppercase tracking-widest">Enter your email to receive a reset link</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 p-4 flex items-center space-x-3 text-red-500 text-sm">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        {message && (
          <div className="bg-accent-neon/10 border border-accent-neon/50 p-4 flex items-center space-x-3 text-accent-neon text-sm">
            <CheckCircle size={18} />
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary-dark" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-border-gold px-12 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm"
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="gold-pill w-full py-4 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{loading ? 'Sending...' : 'Reset Password'}</span>
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="text-center space-y-4">
          <p className="text-xs text-text-secondary-dark uppercase tracking-widest">
            Remembered your password?{' '}
            <Link to="/login" className="text-accent-neon font-bold hover:underline">Log In</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
