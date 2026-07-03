import { motion } from 'framer-motion';
import { content } from '../data/content';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center p-6 pt-20 overflow-hidden bg-gradient-to-br from-warm-cream via-baby-pink to-lavender-mist/20">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-md mx-auto flex flex-col items-center text-center z-10"
      >
        <p className="font-signature text-2xl text-dusty-rose mb-4">Untuk kamu,</p>
        
        <h1 className="font-heading text-5xl md:text-6xl text-cocoa mb-6 text-gradient">
          {content.hero.title}
        </h1>
        
        <p className="font-body text-cocoa/80 text-lg mb-10 px-4 leading-relaxed">
          {content.hero.subtitle}
        </p>

        <div className="relative mb-12">
          {/* Decorative frame */}
          <div className="absolute inset-0 bg-white/40 transform rotate-3 rounded-[32px] shadow-lg"></div>
          <div className="absolute inset-0 bg-rose-blush/20 transform -rotate-2 rounded-[32px]"></div>
          
          <img 
            src={content.hero.photo} 
            alt="Hero" 
            className="relative w-64 h-80 object-cover rounded-[28px] border-4 border-white shadow-2xl z-10"
          />
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -bottom-6 -right-6 bg-white p-3 rounded-full shadow-xl z-20"
          >
            <span className="text-2xl">💕</span>
          </motion.div>
        </div>

      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-dusty-rose/60 flex flex-col items-center"
      >
        <span className="font-body text-sm mb-2">Scroll ke bawah</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
}
