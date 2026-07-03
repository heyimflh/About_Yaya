import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../data/content';
import { X, Heart, Flower2, Pin, Sparkles, Star } from 'lucide-react';

export function PhotoGallery() {
  const [selectedImg, setSelectedImg] = useState<{src: string, caption: string} | null>(null);

  const getPolaroidStyle = (idx: number) => {
    const styles = [
      {
        container: "rotate-2 bg-white",
        decoration: (
          <>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/50 backdrop-blur-sm rotate-2 shadow-sm border border-white/50 z-10"></div>
            <Flower2 className="absolute -bottom-3 -left-3 text-rose-blush z-10 drop-shadow-md" size={32} fill="#FCE4EC" />
          </>
        ),
        imageFilter: "",
        caption: "font-signature text-xl text-cocoa"
      },
      {
        container: "-rotate-2 bg-[#FFFDF9]",
        decoration: (
          <>
            <Pin className="absolute top-2 right-1/2 translate-x-1/2 text-red-400 z-10 drop-shadow-md" size={24} fill="#FCA5A5" />
            <div className="absolute bottom-16 right-2 w-10 h-10 rounded-full border-2 border-rose-blush/40 flex items-center justify-center opacity-50 -rotate-12">
              <span className="text-[10px] font-bold text-rosewood font-body tracking-wider">YAYA</span>
            </div>
          </>
        ),
        imageFilter: "sepia-[0.2]",
        caption: "font-signature text-xl text-rosewood"
      },
      {
        container: "rotate-3 bg-ivory border border-rose-blush/20",
        decoration: (
          <>
            <div className="absolute -top-2 -left-2 w-16 h-5 bg-rose-blush/40 backdrop-blur-sm -rotate-12 shadow-sm z-10"></div>
            <Heart className="absolute top-4 -right-2 text-rose-blush z-10 opacity-70 drop-shadow-sm" size={24} fill="#FCE4EC" />
            <Heart className="absolute bottom-16 -right-1 text-peach z-10 opacity-70" size={16} fill="currentColor" />
          </>
        ),
        imageFilter: "contrast-[1.05]",
        caption: "font-body italic text-lg text-cocoa"
      },
      {
        container: "-rotate-3 bg-white",
        decoration: (
          <>
            <div className="absolute top-2 right-2 w-14 h-4 bg-gradient-to-r from-dusty-rose to-peach backdrop-blur-md rotate-45 shadow-sm z-10 opacity-80 border border-white/40"></div>
            <Sparkles className="absolute -bottom-2 -left-2 text-yellow-400 z-10 drop-shadow-sm" size={28} />
          </>
        ),
        imageFilter: "saturate-110",
        caption: "font-signature text-xl text-dusty-rose"
      },
      {
        container: "rotate-1 bg-[#FAFAFA]",
        decoration: (
          <>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-8 bg-gradient-to-b from-yellow-300 to-yellow-500 rounded-sm shadow-md z-10"></div>
            <Star className="absolute bottom-12 -right-3 text-gold-soft z-10 drop-shadow-sm" size={28} fill="#F4C95D" />
          </>
        ),
        imageFilter: "",
        caption: "font-body text-xs uppercase tracking-widest text-cocoa/60 font-bold"
      },
      {
        container: "-rotate-1 bg-white border border-rose-blush/10",
        decoration: (
          <>
            <div className="absolute -top-2 right-4 w-12 h-5 bg-pink-100/70 backdrop-blur-sm rotate-12 shadow-sm z-10 border border-pink-200/50"></div>
            <div className="absolute -bottom-2 left-4 w-12 h-5 bg-pink-100/70 backdrop-blur-sm -rotate-6 shadow-sm z-10 border border-pink-200/50"></div>
            <Flower2 className="absolute bottom-4 right-2 text-rosewood z-10 opacity-30" size={36} />
          </>
        ),
        imageFilter: "brightness-105",
        caption: "font-signature text-xl text-cocoa/80"
      }
    ];
    return styles[idx % styles.length];
  };

  return (
    <section className="py-20 px-4 bg-warm-cream">
      <div className="text-center mb-12">
        <h2 className="font-heading text-3xl md:text-4xl text-dusty-rose mb-4">About Yayaa 💕</h2>
        <p className="font-body text-cocoa/70">Beberapa dari banyak alasan kenapa aku bahagia.</p>
      </div>

      <div className="max-w-6xl mx-auto flex gap-4 overflow-x-auto pb-12 snap-x snap-mandatory px-4 pt-8" style={{ scrollbarWidth: 'none' }}>
        {content.gallery.map((item, idx) => {
          const style = getPolaroidStyle(idx);
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex-none w-64 md:w-72 snap-center"
            >
              <div 
                className={`p-3 pb-12 rounded-sm shadow-[0_8px_20px_rgba(217,136,155,0.15)] transform transition-all duration-300 hover:scale-[1.03] hover:-translate-y-2 cursor-pointer relative ${style.container}`}
                onClick={() => setSelectedImg(item)}
              >
                {style.decoration}
                
                <img 
                  src={item.src} 
                  alt={item.caption}
                  className={`w-full h-80 object-cover rounded-sm mb-3 pointer-events-none transition-all ${style.imageFilter}`}
                />
                <p className={`text-center absolute bottom-3 w-full left-0 px-2 ${style.caption}`}>
                  {item.caption}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cocoa/80 backdrop-blur-sm"
            onClick={() => setSelectedImg(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-3xl w-full bg-ivory p-4 rounded-xl shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button 
                className="absolute -top-12 right-0 text-white hover:text-rose-blush transition-colors"
                onClick={() => setSelectedImg(null)}
              >
                <X size={32} />
              </button>
              <img 
                src={selectedImg.src} 
                alt={selectedImg.caption}
                className="w-full max-h-[70vh] object-contain rounded-lg"
              />
              <div className="mt-6 flex items-center justify-center gap-2 text-dusty-rose">
                <Heart size={20} fill="currentColor" />
                <p className="font-signature text-2xl text-cocoa">{selectedImg.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
