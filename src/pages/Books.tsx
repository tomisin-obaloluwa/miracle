import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Star, ExternalLink, MessageCircle, CheckCircle2 } from 'lucide-react';
import { BOOKS, DELIVERY_ZONES } from '../constants';
import { motion } from 'motion/react';

import { usePaystackPayment } from 'react-paystack';

export default function Books() {
  const [selectedState, setSelectedState] = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState<any>(null);
  const location = useLocation();

  const config = {
    reference: (new Date()).getTime().toString(),
    email: "reader@example.com",
    amount: 3500 * 100, // Amount is in kobo
    publicKey: (import.meta as any).env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  };

  const onSuccess = (reference: any) => {
    console.log(reference);
    alert("Payment successful! Reference: " + reference.reference);
  };

  const onClose = () => {
    console.log('closed');
  };

  const initializePayment = usePaystackPayment(config);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const handleCheckDelivery = () => {
    const zone = DELIVERY_ZONES.find(z => z.state === selectedState) || DELIVERY_ZONES.find(z => z.state === 'Other');
    setDeliveryInfo(zone);
  };

  const handleBuyNow = (bookTitle: string, price: number) => {
    // In a real app, we'd update the config with the correct price
    initializePayment({
      onSuccess,
      onClose,
    });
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
          Her<br /><span className="text-accent-neon hero-title-outlined">Books.</span>
        </motion.h1>
        <p className="text-text-secondary-dark italic text-2xl font-light">Every one is a world you won't want to leave.</p>
      </section>

      {/* Book Listings */}
      <div className="space-y-48">
        {BOOKS.map((book, index) => (
          <section key={book.id} id={book.id} className="container mx-auto px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-24 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="shadow-[40px_40px_0px_#00FF55] w-full aspect-[2/3] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-4 -left-4">
                  <span className={`px-4 py-1 text-[10px] uppercase tracking-widest font-black ${book.isBestseller ? 'bg-accent-neon text-black' : 'bg-white text-black'}`}>
                    {book.isBestseller ? '✦ Bestseller' : 'New Release'}
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <div className="flex items-center space-x-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className={i < Math.floor(book.rating) ? 'fill-accent-neon text-accent-neon' : 'text-white/20'} />
                    ))}
                    <span className="text-[10px] uppercase tracking-widest text-text-secondary-dark ml-2">{book.rating} Rating</span>
                  </div>
                  <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">{book.title}</h2>
                  <div className="flex flex-wrap gap-3">
                    {book.genre.map(g => (
                      <span key={g} className="text-[10px] font-bold uppercase tracking-widest border border-white/20 px-4 py-1 text-text-secondary-dark">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-text-secondary-dark text-xl font-light leading-relaxed whitespace-pre-line">
                  {book.fullSynopsis}
                </p>

                <div className="grid grid-cols-2 gap-12 py-10 border-y border-white/10">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark mb-2">Paperback</p>
                    <p className="text-4xl font-black text-accent-neon">₦{book.pricePaperback.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark mb-2">eBook</p>
                    <p className="text-4xl font-black text-accent-neon">₦{book.priceEbook.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6">
                  <button
                    onClick={() => handleBuyNow(book.title, book.pricePaperback)}
                    className="gold-pill px-16 py-5 text-sm"
                  >
                    Buy Now
                  </button>
                  <a
                    href={book.goodreadsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="outline-gold px-10 py-5 flex items-center space-x-3"
                  >
                    <span className="text-sm">Goodreads</span>
                    <ExternalLink size={18} />
                  </a>
                </div>

                {/* Delivery Checker */}
                <div className="artistic-card p-8 space-y-6">
                  <h4 className="text-xs font-black uppercase tracking-widest">Check Delivery</h4>
                  <div className="flex gap-0">
                    <select
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="flex-grow bg-transparent border border-white/20 px-6 py-4 text-[10px] uppercase tracking-widest font-bold focus:outline-none focus:border-accent-neon appearance-none"
                    >
                      <option value="" className="bg-deep-bg">Select State</option>
                      {DELIVERY_ZONES.map(z => <option key={z.state} value={z.state} className="bg-deep-bg">{z.state}</option>)}
                    </select>
                    <button
                      onClick={handleCheckDelivery}
                      className="bg-white text-black px-8 py-4 text-[10px] font-black uppercase tracking-widest hover:bg-accent-neon transition-colors"
                    >
                      Check
                    </button>
                  </div>
                  {deliveryInfo && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="flex items-start space-x-3 text-[10px] uppercase tracking-widest text-accent-neon"
                    >
                      <CheckCircle2 size={16} className="mt-[-2px]" />
                      <div>
                        <p className="font-black">Delivery Available</p>
                        <p className="text-text-secondary-dark mt-1">{deliveryInfo.time} · ₦{deliveryInfo.fee} fee</p>
                      </div>
                    </motion.div>
                  )}
                </div>

                <p className="text-[10px] font-bold uppercase tracking-[2px] text-text-secondary-dark">
                  Prefer to order via WhatsApp?{' '}
                  <a href="#" className="text-accent-neon underline underline-offset-4">Chat with us →</a>
                </p>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* Coming Soon */}
      <section className="container mx-auto px-6 mt-48">
        <div className="artistic-card p-20 text-center space-y-12">
          <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">More stories<br /><span className="text-accent-neon">Are coming.</span></h2>
          <p className="text-text-secondary-dark text-xl font-light max-w-2xl mx-auto">
            Miracle is currently writing her next novel. Sign up below to be notified the moment it's available.
          </p>
          <div className="max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row gap-0">
              <input
                type="email"
                placeholder="YOUR@EMAIL.COM"
                className="flex-grow bg-transparent border border-white/20 px-8 py-5 focus:outline-none focus:border-accent-neon transition-colors text-[10px] uppercase tracking-widest font-bold"
                required
              />
              <button type="submit" className="bg-accent-neon text-black px-12 py-5 text-[10px] font-black uppercase tracking-widest whitespace-nowrap hover:bg-white transition-colors">
                Notify Me
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
