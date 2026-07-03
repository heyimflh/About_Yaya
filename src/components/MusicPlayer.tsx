import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { content } from '../data/content';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [, setShowPrompt] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      
      // Attempt autoplay
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
        }).catch(error => {
          console.log("Auto-play prevented", error);
          setShowPrompt(true); // Only show prompt if browser blocked autoplay
        });
      }
      
      const handlePause = () => setIsPlaying(false);
      audioRef.current.addEventListener('pause', handlePause);
      const handlePlay = () => setIsPlaying(true);
      audioRef.current.addEventListener('play', handlePlay);
      
      return () => {
        audioRef.current?.removeEventListener('pause', handlePause);
        audioRef.current?.removeEventListener('play', handlePlay);
      };
    }
  }, []);

  const togglePlay = () => {
    setShowPrompt(false);
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };



  return (
    <>
      <audio ref={audioRef} src={content.music.src} loop />
      
      {/* Minimalist Spectrum Icon */}
      <div 
        onClick={togglePlay}
        className="fixed bottom-4 right-4 z-50 pointer-events-auto cursor-pointer flex items-center justify-center w-10 h-10 group"
      >
        <div className="flex items-end justify-center gap-[3px] h-5 w-5 drop-shadow-sm">
          {isPlaying ? (
            <>
              <motion.div animate={{ height: ["40%", "100%", "40%"] }} transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }} className="w-1 bg-dusty-rose rounded-full opacity-80" />
              <motion.div animate={{ height: ["70%", "30%", "70%"] }} transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }} className="w-1 bg-dusty-rose rounded-full opacity-80" />
              <motion.div animate={{ height: ["30%", "90%", "30%"] }} transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }} className="w-1 bg-dusty-rose rounded-full opacity-80" />
              <motion.div animate={{ height: ["100%", "50%", "100%"] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="w-1 bg-dusty-rose rounded-full opacity-80" />
            </>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-dusty-rose opacity-60 group-hover:opacity-100 transition-opacity self-center">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>
      </div>
    </>
  );
}
