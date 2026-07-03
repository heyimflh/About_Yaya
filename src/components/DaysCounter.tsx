import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { content } from '../data/content';
import { Heart } from 'lucide-react';

export function DaysCounter() {
  const [timeStats, setTimeStats] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    const meetDate = new Date(content.calendar.meetDate).getTime();
    
    const updateTimer = () => {
      const now = new Date().getTime();
      const diffTime = Math.abs(now - meetDate);
      
      const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffTime % (1000 * 60)) / 1000);
      
      setTimeStats({ days, hours, minutes, seconds });
    };

    updateTimer(); // Initial call
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 bg-baby-pink relative overflow-hidden flex flex-col items-center text-center">
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute w-64 h-64 bg-rose-blush/20 rounded-full blur-3xl"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-2xl mx-auto"
      >
        <Heart className="w-10 h-10 text-rosewood mx-auto mb-6" fill="currentColor" />
        
        <p className="font-body text-cocoa/80 text-lg mb-6">
          Waktu berjalan, tapi rasa ini tetap sama...
        </p>
        
        <div className="grid grid-cols-4 gap-2 md:gap-4 mb-8">
          <div className="bg-white/60 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-rose-blush/30 shadow-sm flex flex-col items-center">
            <span className="font-heading text-3xl md:text-5xl text-dusty-rose mb-1">{timeStats.days}</span>
            <span className="font-signature text-lg md:text-xl text-rosewood">Hari</span>
          </div>
          <div className="bg-white/60 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-rose-blush/30 shadow-sm flex flex-col items-center">
            <span className="font-heading text-3xl md:text-5xl text-dusty-rose mb-1">{timeStats.hours}</span>
            <span className="font-signature text-lg md:text-xl text-rosewood">Jam</span>
          </div>
          <div className="bg-white/60 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-rose-blush/30 shadow-sm flex flex-col items-center">
            <span className="font-heading text-3xl md:text-5xl text-dusty-rose mb-1">{timeStats.minutes}</span>
            <span className="font-signature text-lg md:text-xl text-rosewood">Menit</span>
          </div>
          <div className="bg-white/60 backdrop-blur-sm p-3 md:p-4 rounded-xl border border-rose-blush/30 shadow-sm flex flex-col items-center">
            <span className="font-heading text-3xl md:text-5xl text-dusty-rose mb-1">{timeStats.seconds}</span>
            <span className="font-signature text-lg md:text-xl text-rosewood">Detik</span>
          </div>
        </div>
        
        <p className="font-body text-cocoa/80 text-lg max-w-sm mx-auto">
          sejak awal kita bertemu virtual lewat WhatsApp. Dan aku bersyukur setiap waktunya.
        </p>
      </motion.div>
    </section>
  );
}
