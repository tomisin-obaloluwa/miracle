import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Enquiry',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      await addDoc(collection(db, 'contact_messages'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setStatus('success');
      setFormData({ name: '', email: '', subject: 'General Enquiry', message: '' });
    } catch (error) {
      console.error('Contact error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="pt-48 pb-32 relative z-10">
      <section className="container mx-auto px-6 mb-24 space-y-6 text-left">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-8xl font-black tracking-tighter uppercase leading-none"
        >
          Get in<br /><span className="text-accent-neon hero-title-outlined">Touch.</span>
        </motion.h1>
        <p className="text-text-secondary-dark italic text-2xl font-light">
          For press, partnerships, bulk book orders, and general enquiries.
        </p>
      </section>

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Info */}
          <div className="space-y-16">
            <div className="space-y-8">
              <h2 className="text-4xl font-black tracking-tighter uppercase">Let's connect.</h2>
              <p className="text-text-secondary-dark text-xl font-light leading-relaxed">
                Whether you're a reader with a question, a journalist looking for an interview, or a school interested in a partnership, we'd love to hear from you.
              </p>
            </div>

            <div className="space-y-8">
              <a href="mailto:hello@miracleenkwor.com" className="flex items-center space-x-6 group">
                <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent-neon transition-all duration-300">
                  <Mail className="text-white group-hover:text-black" size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Email</p>
                  <p className="text-xl font-bold">hello@miracleenkwor.com</p>
                </div>
              </a>

              <a href="#" className="flex items-center space-x-6 group">
                <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent-neon transition-all duration-300">
                  <Instagram className="text-white group-hover:text-black" size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Instagram</p>
                  <p className="text-xl font-bold">@miracleenkwor</p>
                </div>
              </a>

              <a href="#" className="flex items-center space-x-6 group">
                <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent-neon transition-all duration-300">
                  <MessageCircle className="text-white group-hover:text-black" size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">WhatsApp</p>
                  <p className="text-xl font-bold">Quick Chat</p>
                </div>
              </a>
            </div>

            <div className="p-10 artistic-card">
              <p className="text-sm text-text-secondary-dark italic font-light">
                "We typically respond within 2 business days."
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="artistic-card p-12">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6"
              >
                <CheckCircle2 size={64} className="text-accent-neon" />
                <h3 className="text-3xl font-black uppercase tracking-tighter">Message Sent</h3>
                <p className="text-text-secondary-dark">Thank you for reaching out. We'll get back to you soon.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="gold-pill px-12 py-4"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Email</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Subject</label>
                  <select 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm appearance-none"
                  >
                    <option className="bg-deep-bg">General Enquiry</option>
                    <option className="bg-deep-bg">Press / Media</option>
                    <option className="bg-deep-bg">Bulk Order</option>
                    <option className="bg-deep-bg">School Enquiry</option>
                    <option className="bg-deep-bg">Partnership</option>
                    <option className="bg-deep-bg">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Message</label>
                  <textarea 
                    rows={6} 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm" 
                    required 
                  />
                </div>
                
                {status === 'error' && (
                  <div className="flex items-center space-x-2 text-red-500 text-xs uppercase tracking-widest font-bold">
                    <AlertCircle size={16} />
                    <span>Failed to send message. Please try again.</span>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="gold-pill w-full py-5 text-sm disabled:opacity-50"
                >
                  {status === 'loading' ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
