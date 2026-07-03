import { motion } from 'framer-motion';
import { content } from '../data/content';
import { CalendarHeart, MapPin } from 'lucide-react';

export function MemoryCalendar() {
  const dateObj = new Date(content.calendar.meetDate);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString('id-ID', { month: 'long' });
  const year = dateObj.getFullYear();

  return (
    <section className="py-20 px-6 bg-ivory">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-md mx-auto"
      >
        <div className="glass-card-sm p-8 text-center relative overflow-hidden">
          {/* Top tape decoration */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/40 backdrop-blur-sm rotate-2 shadow-sm border border-white/50"></div>
          
          <CalendarHeart className="w-12 h-12 text-dusty-rose mx-auto mb-6" />
          
          <h2 className="font-heading text-2xl text-cocoa mb-2">
            The Day We Met
          </h2>
          
          <div className="my-6">
            <div className="text-5xl font-heading text-dusty-rose mb-2">{day}</div>
            <div className="text-xl font-body text-rosewood">{month} {year}</div>
          </div>
          
          <p className="font-signature text-xl text-cocoa/70 mb-4">
            {content.calendar.momentName}
          </p>
          
          {content.calendar.location && (
            <div className="flex items-center justify-center gap-2 text-sm text-cocoa/60 bg-baby-pink/50 w-fit mx-auto px-4 py-2 rounded-full">
              <MapPin size={14} />
              <span>{content.calendar.location}</span>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
