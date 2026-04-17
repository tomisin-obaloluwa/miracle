import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { EVENTS } from '../constants';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export default function Bookings() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: 'School Visit',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setStatus('success');
      setFormData({ name: '', email: '', eventType: 'School Visit', message: '' });
    } catch (error) {
      console.error('Booking error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="pt-48 pb-32 relative z-10">
      {/* Hero */}
      <section className="container mx-auto px-6 mb-32 text-left space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-8xl font-black tracking-tighter uppercase leading-none"
        >
          Bring the<br /><span className="text-accent-neon hero-title-outlined">Story to Life.</span>
        </motion.h1>
        <p className="text-text-secondary-dark italic text-2xl font-light max-w-2xl">
          Book Miracle for school visits, literary festivals, panel discussions, book signings, and keynote appearances.
        </p>
      </section>

      {/* Booking Types */}
      <section className="container mx-auto px-6 mb-48">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: 'School & University Visits',
              desc: 'An author talk or reading session for students — interactive, inspiring, and tailored to your group.',
              cta: 'Enquire about a school visit →'
            },
            {
              title: 'Book Signings & Launch Events',
              desc: 'Planning a bookshop event, literary festival, or launch? Let\'s make it memorable.',
              cta: 'Enquire about an event →'
            },
            {
              title: 'Panel Discussions & Talks',
              desc: 'Miracle speaks on Nigerian fiction, young adult storytelling, and the future of African mystery writing.',
              cta: 'Enquire about a panel →'
            },
            {
              title: 'Corporate & Brand Events',
              desc: 'For brands that want to align with literary excellence and Nigerian cultural pride.',
              cta: 'Enquire about corporate →'
            }
          ].map((type, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="artistic-card p-10 flex flex-col"
            >
              <h3 className="text-xl font-black uppercase tracking-tighter mb-6">{type.title}</h3>
              <p className="text-text-secondary-dark text-sm font-light mb-10 flex-grow">{type.desc}</p>
              <button className="text-accent-neon text-[10px] font-black uppercase tracking-widest hover:underline text-left">
                {type.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section className="container mx-auto px-6 mb-48">
        <div className="max-w-6xl mx-auto artistic-card p-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="space-y-12">
              <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">Booking<br /><span className="text-accent-neon">Enquiry.</span></h2>
              <p className="text-text-secondary-dark text-xl font-light leading-relaxed">
                We respond to all booking enquiries within 2 business days. For urgent requests, WhatsApp us directly.
              </p>
              <a href="#" className="inline-flex items-center space-x-4 gold-pill px-10 py-5">
                <MessageCircle size={20} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="relative">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-6"
                >
                  <CheckCircle2 size={64} className="text-accent-neon" />
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Enquiry Received</h3>
                  <p className="text-text-secondary-dark">We'll review your request and get back to you shortly.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="gold-pill px-12 py-4"
                  >
                    New Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm" 
                        required 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Email Address</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm" 
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Event Type</label>
                    <select 
                      value={formData.eventType}
                      onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                      className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm appearance-none"
                    >
                      <option className="bg-deep-bg">School Visit</option>
                      <option className="bg-deep-bg">Book Signing</option>
                      <option className="bg-deep-bg">Panel Discussion</option>
                      <option className="bg-deep-bg">Corporate</option>
                      <option className="bg-deep-bg">Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] font-bold text-text-secondary-dark">Message / Event Details</label>
                    <textarea 
                      rows={4} 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-transparent border border-white/20 px-6 py-4 focus:outline-none focus:border-accent-neon transition-colors text-sm" 
                      required 
                    />
                  </div>
                  
                  {status === 'error' && (
                    <div className="flex items-center space-x-2 text-red-500 text-xs uppercase tracking-widest font-bold">
                      <AlertCircle size={16} />
                      <span>Failed to send enquiry. Please try again.</span>
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className="gold-pill w-full py-5 text-sm disabled:opacity-50"
                  >
                    {status === 'loading' ? 'SENDING...' : 'SEND BOOKING ENQUIRY'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="container mx-auto px-6">
        <div className="text-left mb-24 space-y-6">
          <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">Where to find<br /><span className="text-accent-neon">Her next.</span></h2>
        </div>

        <div className="max-w-6xl mx-auto space-y-12">
          {EVENTS.map((event) => (
            <div key={event.id} className="artistic-card p-12 flex flex-col md:flex-row md:items-center justify-between gap-12 group hover:shadow-[30px_30px_0px_#00FF55] transition-all duration-500">
              <div className="space-y-6">
                <h3 className="text-3xl font-black uppercase tracking-tighter">{event.name}</h3>
                <div className="flex flex-wrap gap-8 text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark">
                  <div className="flex items-center space-x-3">
                    <Calendar size={16} className="text-accent-neon" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock size={16} className="text-accent-neon" />
                    <span>{new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin size={16} className="text-accent-neon" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="text-text-secondary-dark text-lg font-light max-w-2xl">{event.description}</p>
              </div>
              <button className="gold-pill whitespace-nowrap px-12 py-4">
                {event.isFree ? 'Free Event' : 'Get Tickets'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
