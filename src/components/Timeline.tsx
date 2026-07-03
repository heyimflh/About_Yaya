import { motion } from 'framer-motion';
import { content } from '../data/content';
import { Sparkles, Map, CheckCircle2, Clock } from 'lucide-react';

export function Timeline() {
  return (
    <section className="py-20 px-6 bg-ivory">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-heading text-3xl text-center text-dusty-rose mb-12">Perjalanan Kita</h2>
        
        <div className="relative border-l-2 border-rose-blush/50 ml-4 md:ml-1/2">
          {content.timeline.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="mb-10 ml-8 relative"
            >
              <div className="absolute -left-[41px] top-1 bg-white border-2 border-dusty-rose w-5 h-5 rounded-full z-10" />
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-rose-blush/20 hover:shadow-md transition-shadow">
                <span className="text-xs font-bold uppercase tracking-widest text-dusty-rose/80 mb-1 block">
                  {item.date}
                </span>
                <h3 className="font-heading text-xl text-rosewood mb-2">{item.title}</h3>
                <p className="font-body text-cocoa/80 text-sm md:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Wishlist() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-baby-pink to-lavender-mist/20 relative overflow-hidden">
      {/* Playful Background Elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2Z" stroke="#D9889B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="absolute bottom-20 left-10 opacity-10">
        <Sparkles size={120} className="text-dusty-rose" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block relative">
            <Map className="w-12 h-12 text-rose-blush mb-4" strokeWidth={1.5} />
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -top-2 -right-2 text-yellow-400"
            >
              <Sparkles size={20} />
            </motion.div>
          </div>
          <h2 className="font-heading text-4xl text-cocoa mb-3 drop-shadow-sm">Wishlist Date Kitaa</h2>
          <p className="font-body text-cocoa/70 text-lg bg-white/40 px-6 py-2 rounded-full inline-block backdrop-blur-sm border border-white/50">
            Semoga suatu hari kita bisa ke sini bareng yaa ✈️
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {content.wishlist.map((item, idx) => {
            // Pseudo-random rotations for a scattered look
            const rotations = [2, -2, 3, -3, 1, -1];
            const rotation = rotations[idx % rotations.length];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ scale: 1.05, rotate: 0, y: -10 }}
                transition={{ 
                  duration: 0.5, 
                  delay: idx * 0.1,
                  type: "spring",
                  bounce: 0.4
                }}
                viewport={{ once: true, margin: "0px" }}
                style={{ rotate: rotation }}
                className="w-full sm:w-[calc(50%-1rem)] md:w-[calc(33.333%-1.5rem)] max-w-sm bg-[#FFFDF9] p-6 pt-8 rounded-xl shadow-[0_10px_30px_rgba(217,136,155,0.15)] border border-rose-blush/20 relative group cursor-pointer"
              >
                {/* Washi Tape Decoration */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-rose-blush/30 backdrop-blur-sm -rotate-2 opacity-80 mix-blend-multiply border-l-2 border-r-2 border-rose-blush/20" style={{ clipPath: 'polygon(0% 0%, 100% 5%, 95% 100%, 5% 95%)' }}></div>
                
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#D9889B 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                
                <h3 className="font-heading text-xl text-dusty-rose mb-2 relative z-10 pr-6">{item.place}</h3>
                
                <p className="font-body text-cocoa/75 text-sm mb-8 relative z-10 min-h-[2.5rem]">
                  {item.reason}
                </p>
                
                {/* Cute Status Sticker */}
                <div className="absolute bottom-5 right-5 z-10">
                  {item.status === 'Dream' && (
                    <div className="bg-purple-100/80 backdrop-blur-sm text-purple-600 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-purple-200 text-xs font-bold uppercase tracking-widest transform group-hover:rotate-3 transition-transform">
                      <Sparkles size={14} /> {item.status}
                    </div>
                  )}
                  {item.status === 'Soon' && (
                    <div className="bg-rose-100/80 backdrop-blur-sm text-rose-600 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-rose-200 text-xs font-bold uppercase tracking-widest transform group-hover:-rotate-3 transition-transform">
                      <Clock size={14} /> {item.status}
                    </div>
                  )}
                  {item.status === 'Planned' && (
                    <div className="bg-emerald-100/80 backdrop-blur-sm text-emerald-600 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-emerald-200 text-xs font-bold uppercase tracking-widest transform group-hover:rotate-3 transition-transform">
                      <CheckCircle2 size={14} /> {item.status}
                    </div>
                  )}
                </div>

                {/* Decorative Heart */}
                <div className="absolute bottom-5 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#D9889B" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
