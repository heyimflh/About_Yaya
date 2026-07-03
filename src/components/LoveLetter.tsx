import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { content } from '../data/content';
import { HeartHandshake } from 'lucide-react';

export function LoveLetter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayedText, setDisplayedText] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (isInView && !hasStarted.current) {
      hasStarted.current = true;
      setIsTyping(true);
      
      let currentPara = 0;
      let currentChar = 0;
      let tempDisplay: string[] = [''];
      let isActive = true;

      const typeNextChar = () => {
        if (!isActive) return;

        if (currentPara >= content.letter.length) {
          setIsTyping(false);
          return;
        }

        const paragraph = content.letter[currentPara];
        
        if (currentChar < paragraph.length) {
          tempDisplay[currentPara] = paragraph.substring(0, currentChar + 1);
          setDisplayedText([...tempDisplay]);
          
          const char = paragraph[currentChar];
          currentChar++;
          
          // Realistic typing delay
          let delay = Math.random() * 50 + 30; // 30-80ms default
          if (char === '.' || char === ',' || char === '!') {
            delay = 300; // Pause at punctuation
          } else if (char === ' ') {
            delay = 60;
          }

          setTimeout(typeNextChar, delay);
        } else {
          currentPara++;
          currentChar = 0;
          if (currentPara < content.letter.length) {
            tempDisplay.push('');
            setTimeout(typeNextChar, 500); // Pause between paragraphs
          } else {
            setIsTyping(false);
          }
        }
      };

      typeNextChar();

      return () => {
        isActive = false;
      };
    }
  }, [isInView]);

  return (
    <section className="py-24 px-4 bg-warm-cream flex justify-center relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-rose-blush/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-3xl w-full relative z-10">
        {/* Vintage Paper Container */}
        <div className="w-full bg-gradient-to-br from-[#FDF8EF] to-[#F5EBE0] rounded-sm shadow-[0_20px_40px_rgba(139,115,85,0.15)] p-8 md:p-14 relative border border-[#E8D5B5] overflow-hidden">
          
          {/* Subtle paper texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>

          <div className="absolute top-0 right-0 p-8 opacity-20">
            <HeartHandshake size={56} className="text-[#A67B5B]" />
          </div>
          
          {/* Stamp / Date */}
          <div className="mb-12 border-b border-[#D4C3B3] pb-4 text-[#8C6D58] font-body text-sm md:text-base flex justify-between items-end relative z-10 tracking-widest uppercase">
            <span>Surat untukmu</span>
            <span className="font-signature text-2xl text-[#B47C7C] lowercase tracking-normal">With Love</span>
          </div>

          <div className="space-y-6 md:space-y-8 font-signature text-[#5C4A3D] text-2xl md:text-4xl leading-[1.6] md:leading-[1.8] relative z-10 min-h-[50vh]">
            {displayedText.map((text, idx) => (
              <p key={idx} className={`${idx === 0 ? "text-3xl md:text-5xl mb-8 text-[#8E5A5A]" : ""}`}>
                {text}
                {isTyping && idx === displayedText.length - 1 && (
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.7 }}
                    className="inline-block w-[3px] h-6 md:h-8 bg-[#8C6D58] ml-1 align-middle opacity-70"
                  />
                )}
              </p>
            ))}
            
            {!isTyping && displayedText.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="pt-12"
              >
                <p className="font-signature text-3xl md:text-4xl text-[#B47C7C] text-right">
                  Dari seseorang yang menyayangimu.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
