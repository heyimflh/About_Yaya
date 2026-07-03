import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { content } from '../data/content';
import { Film, Play, Heart, Flower2, Pin, Sparkles, Star } from 'lucide-react';

function VideoCard({ video, style, onPlay, onPause }: { video: any, style: any, onPlay: (v: HTMLMediaElement) => void, onPause: (v: HTMLMediaElement) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (videoRef.current) {
            // Attempt to autoplay
            videoRef.current.play().catch(e => console.log("Autoplay blocked:", e));
          }
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
          }
        }
      });
    }, { threshold: 0.6 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`p-3 pb-14 rounded-sm shadow-[0_8px_20px_rgba(217,136,155,0.15)] transform transition-all duration-300 hover:scale-[1.03] relative flex-none w-80 md:w-96 snap-center ${style.container}`}
    >
      {style.decoration}
      
      <div 
        className="w-full aspect-video rounded-sm mb-3 relative overflow-hidden bg-black/10 cursor-pointer group flex items-center justify-center"
        onClick={togglePlay}
      >
        <video 
          ref={videoRef}
          src={video.src}
          playsInline
          loop
          className={`absolute w-[56.25%] h-[177.777%] -rotate-90 object-cover transition-all ${style.imageFilter}`}
          onPlay={(e) => {
            setIsPlaying(true);
            onPlay(e.currentTarget);
          }}
          onPause={(e) => {
            setIsPlaying(false);
            onPause(e.currentTarget);
          }}
        />
        
        {/* Custom Play Button Overlay - hidden when playing */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/20 z-20"
            >
              <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white border border-white/40 shadow-lg group-hover:scale-110 transition-transform">
                <Play fill="currentColor" size={24} className="ml-1" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <p className={`text-center absolute bottom-4 w-full left-0 px-3 leading-tight ${style.caption}`}>
        {video.caption}
      </p>
    </div>
  );
}

export function VideoMemories() {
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

  const handlePlay = (currentTarget: HTMLMediaElement) => {
    // Pause all other media
    const medias = document.querySelectorAll('video, audio');
    medias.forEach(media => {
      if (media !== currentTarget) {
        (media as HTMLMediaElement).pause();
      }
    });
  };

  const handlePause = (currentTarget: HTMLMediaElement) => {
    // Check if any video is still playing
    const videos = document.querySelectorAll('video');
    let anyPlaying = false;
    videos.forEach(v => {
      if (!v.paused && v !== currentTarget) {
        anyPlaying = true;
      }
    });

    // If no videos are playing, resume the background music
    if (!anyPlaying) {
      const audio = document.querySelector('audio');
      if (audio) {
        audio.play().catch(e => console.log("BGM autoplay prevented:", e));
      }
    }
  };

  return (
    <section className="py-20 px-4 bg-ivory relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-baby-pink rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-lavender-mist rounded-full blur-3xl opacity-40 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10">
        <div className="text-center mb-12">
          <Film className="w-10 h-10 text-dusty-rose mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-4xl text-cocoa mb-4">Video Cantikkuu</h2>
          <p className="font-body text-cocoa/70">Waktu berjalan, tapi kenangan ini tetap berputar.</p>
        </div>

        <div className="max-w-6xl mx-auto flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory px-4 pt-8" style={{ scrollbarWidth: 'none' }}>
          {content.videos.map((video, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="flex-none snap-center"
            >
              <VideoCard 
                video={video} 
                style={getPolaroidStyle(idx)} 
                onPlay={handlePlay} 
                onPause={handlePause}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
