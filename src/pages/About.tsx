import { motion } from 'motion/react';
import { Download } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-light-bg text-text-on-light pt-32 pb-24 min-h-screen">
      {/* Hero */}
      <section className="container mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <img
              src="https://picsum.photos/seed/miracle/800/1000"
              alt="Miracle Emeka-Nkwor"
              className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-serif">Meet Miracle.</h1>
            <div className="space-y-6 text-text-secondary-light text-lg leading-relaxed">
              <p>
                Miracle Emeka-Nkwor is a bestselling Nigerian author of mystery thriller novels. Her stories are set in Nigeria, written with cinematic suspense, and built around fundamental moral questions facing teenagers and young adults today.
              </p>
              <p>
                She is the author who makes Nigerian young people see themselves as the protagonists of gripping, high-stakes stories — while quietly challenging them to think about identity, consequence, and integrity.
              </p>
              <p>
                I write the stories I needed to find when I was younger — and couldn't.
              </p>
            </div>
            <div className="pt-8 border-t border-primary-gold/20">
              <p className="text-primary-gold font-serif text-2xl italic">
                "Every great mystery begins with a truth someone desperately wants hidden."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why She Writes */}
      <section className="container mx-auto px-6 mb-24 py-24 border-y border-primary-gold/10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif">Why these stories? Why now?</h2>
          <div className="space-y-6 text-text-secondary-light text-lg leading-relaxed">
            <p>
              Miracle's novels don't flinch. She writes about the Nigeria she knows — its secrets, its pressures, its people. She writes for the young adults who deserve to see themselves at the center of something thrilling.
            </p>
            <p>
              Her mission is to create page-turners with a conscience, stories that don't just thrill you — they change how you think about the world around you.
            </p>
          </div>
        </div>
      </section>

      {/* Press Kit */}
      <section className="container mx-auto px-6 mb-24">
        <div className="bg-white rounded-3xl p-12 shadow-xl border border-primary-gold/10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">For press and media.</h2>
            <p className="text-text-secondary-light">
              High-resolution author photos, press releases, and interview availability are all available on request. We respond within 48 hours.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="gold-pill flex items-center space-x-2">
                <Download size={18} />
                <span>Press Photos</span>
              </button>
              <button className="outline-gold flex items-center space-x-2">
                <Download size={18} />
                <span>Author Bio</span>
              </button>
            </div>
          </div>
          <div className="bg-light-bg p-8 rounded-2xl border border-primary-gold/5">
            <h4 className="font-serif text-xl mb-4">School Partnerships</h4>
            <p className="text-text-secondary-light text-sm mb-6">
              Miracle's novels are ideal for secondary school and university reading lists. Interested in a class set or author talk?
            </p>
            <button className="text-primary-gold font-bold hover:underline">Make an inquiry →</button>
          </div>
        </div>
      </section>
    </div>
  );
}
