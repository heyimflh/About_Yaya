import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../data/content';
import { MessageCircleHeart, Sparkles } from 'lucide-react';

export function SweetWords() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState(1);

  const getNewNote = () => {
    setDirection(1);
    const availableIndices = content.sweetNotes.map((_, i) => i).filter(i => i !== currentIndex);
    const randomIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    setCurrentIndex(randomIdx);
  };

  return (
    <section className="py-24 px-6 bg-lavender-mist/30 relative flex flex-col items-center min-h-[60vh] justify-center overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pink-300/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-2xl"></div>

      <div className="text-center mb-10 z-10">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <MessageCircleHeart className="w-14 h-14 text-rose-blush mx-auto mb-4 drop-shadow-md" strokeWidth={1.5} />
        </motion.div>
        <h2 className="font-heading text-3xl md:text-4xl text-cocoa mb-3">Kata Manis Untukmu</h2>
        <p className="font-body text-cocoa/60 text-lg max-w-sm mx-auto">
          Ketuk kertas ini untuk mengambil pesan manis lainnya saat kamu butuh senyuman.
        </p>
      </div>

      <div className="relative w-full max-w-sm h-72 flex justify-center items-center perspective-1000 z-10 cursor-pointer group" onClick={getNewNote}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            initial={{ rotateX: 90, opacity: 0, y: -20, rotateZ: -5 }}
            animate={{ rotateX: 0, opacity: 1, y: 0, rotateZ: (currentIndex % 2 === 0 ? 2 : -2) }}
            exit={{ rotateX: -90, opacity: 0, y: 20, rotateZ: 5 }}
            transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
            className="absolute w-full h-full flex justify-center items-center"
          >
            {/* The Sticky Note */}
            <div className="w-[90%] md:w-full h-full bg-gradient-to-br from-[#FFFCE8] to-[#FFF9C4] rounded-sm shadow-[2px_10px_20px_rgba(0,0,0,0.08)] p-8 flex flex-col items-center justify-center relative border border-yellow-200/50 transition-transform group-hover:scale-[1.02]">
              
              {/* Folded corner effect */}
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tl from-transparent via-transparent to-[#FCE784] rounded-tl-lg shadow-[-2px_-2px_4px_rgba(0,0,0,0.05)]"></div>

              {/* Pin decoration */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-md border-2 border-red-300 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white/60 blur-[1px] absolute top-1 left-1"></div>
              </div>
              
              <Sparkles className="absolute top-4 left-4 text-yellow-500/30" size={24} />
              <Sparkles className="absolute bottom-6 right-8 text-yellow-500/30" size={16} />

              <p className="font-signature text-3xl text-cocoa text-center leading-relaxed drop-shadow-sm mt-2">
                "{content.sweetNotes[currentIndex]}"
              </p>

              <p className="absolute bottom-4 left-0 w-full text-center text-[10px] font-body text-cocoa/30 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                Ketuk untuk membuka yang baru
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
