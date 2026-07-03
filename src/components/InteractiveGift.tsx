import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../data/content';
import { Gift, Heart, Stars } from 'lucide-react';

export function InteractiveGift() {
  const [opened, setOpened] = useState(false);
  const [currentReason, setCurrentReason] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextReason = () => {
    setDirection(1);
    setCurrentReason((prev) => (prev + 1) % content.reasons.length);
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-warm-cream to-baby-pink/50 relative overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      {!opened ? (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpened(true)}
          className="cursor-pointer group flex flex-col items-center z-10"
        >
          {/* Magical Glowing Gift Box */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-dusty-rose/40 blur-3xl rounded-full animate-pulse transform scale-150"></div>
            
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, -2, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 h-40 bg-gradient-to-br from-dusty-rose via-rose-blush to-peach rounded-3xl shadow-[0_20px_50px_rgba(217,136,155,0.4)] flex items-center justify-center relative transform transition-transform group-hover:scale-110 border-4 border-white/40 backdrop-blur-sm"
            >
              <Gift size={64} className="text-white drop-shadow-lg" strokeWidth={1.5} />
              
              <div className="absolute -top-4 -right-4 bg-white p-3 rounded-full shadow-lg border border-rose-blush/20">
                <Heart size={28} className="text-rose-blush animate-pulse" fill="currentColor" />
              </div>

              {/* Floating stars around the box */}
              <Stars className="absolute -top-6 -left-4 text-yellow-400 opacity-60" size={24} />
              <Sparkles className="absolute bottom-4 -right-8 text-yellow-400 opacity-80" size={28} />
            </motion.div>
          </div>
          
          <h3 className="font-heading text-3xl md:text-4xl text-cocoa drop-shadow-sm group-hover:text-dusty-rose transition-colors">
            Ada Hadiah Untukmu
          </h3>
          <p className="font-body text-cocoa/60 text-lg mt-3 bg-white/50 px-6 py-2 rounded-full backdrop-blur-sm border border-white">
            Sentuh kotaknya untuk membuka ✨
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
          className="w-full max-w-md z-10 flex flex-col items-center relative"
        >
          <div className="text-center mb-8">
            <h3 className="font-heading text-3xl md:text-4xl text-dusty-rose mb-2 drop-shadow-sm">
              Kenapa Aku Sayang Kamu
            </h3>
            <p className="font-body text-cocoa/60">Ketuk kartunya untuk membaca alasan lainnya.</p>
          </div>
          
          <div 
            className="relative w-full h-80 perspective-1000 cursor-pointer group"
            onClick={nextReason}
          >
            {/* Background stack effect */}
            <div className="absolute top-4 left-4 w-full h-full bg-white/40 rounded-3xl border border-white/60 -rotate-3 scale-95 shadow-sm transition-transform group-hover:-rotate-6"></div>
            <div className="absolute top-2 left-2 w-full h-full bg-white/60 rounded-3xl border border-white/80 rotate-2 scale-95 shadow-sm transition-transform group-hover:rotate-6"></div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentReason}
                custom={direction}
                initial={{ x: 100, opacity: 0, rotateZ: 10 }}
                animate={{ x: 0, opacity: 1, rotateZ: 0 }}
                exit={{ x: -100, opacity: 0, rotateZ: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-0 bg-white rounded-3xl p-8 md:p-10 shadow-[0_15px_40px_rgba(217,136,155,0.2)] flex flex-col items-center justify-center text-center border border-rose-blush/20 bg-gradient-to-br from-white to-pink-50"
              >
                {/* Decorative corners */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-rose-blush/30 rounded-tl-xl"></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-rose-blush/30 rounded-br-xl"></div>

                <span className="text-6xl font-heading text-rose-blush/20 absolute top-6 left-6 leading-none">"</span>
                
                <p className="font-body text-xl md:text-2xl text-cocoa leading-relaxed z-10 relative px-4">
                  {content.reasons[currentReason]}
                </p>
                
                <span className="text-6xl font-heading text-rose-blush/20 absolute bottom-0 right-6 leading-none rotate-180">"</span>
                
                <div className="absolute -bottom-5 bg-gradient-to-r from-dusty-rose to-peach px-6 py-2 rounded-full text-sm font-bold text-white shadow-lg tracking-widest">
                  {currentReason + 1} / {content.reasons.length}
                </div>

                <p className="absolute bottom-4 text-[10px] uppercase tracking-widest text-cocoa/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Tap for next
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Decorative background when opened */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-blush/30"
              initial={{ 
                y: '100vh', 
                x: `${Math.random() * 100}vw`,
                rotate: 0,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: '-20vh',
                rotate: Math.random() * 360
              }}
              transition={{ 
                duration: Math.random() * 8 + 8,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear"
              }}
            >
              {i % 3 === 0 ? <Heart size={24} fill="currentColor" /> : <Sparkles size={20} />}
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}

function Sparkles({ size, className }: { size: number, className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" fill="currentColor" />
    </svg>
  );
}
