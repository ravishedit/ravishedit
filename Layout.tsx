import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div 
          exit={{ opacity: 0, visibility: 'hidden' }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="font-display text-[clamp(4rem,12vw,9rem)] font-black tracking-tighter text-white">
            RAVI<span className="text-primary">SH</span>
          </div>
          <div className="w-[200px] h-[3px] bg-[#1a1a1a] rounded-full overflow-hidden mt-4">
            <motion.div 
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-5 md:px-10 py-4 flex justify-between items-center border-b border-border bg-dark/85 backdrop-blur-md"
    >
      <a href="#" className="font-display font-black text-xl md:text-2xl tracking-wide text-white">
        Ravish<span className="text-primary">.Edit</span>
      </a>
      <ul className="hidden md:flex gap-8 list-none">
        <li><a href="#about" className="text-muted text-sm font-medium tracking-wide uppercase hover:text-white transition-colors">Profile</a></li>
        <li><a href="#portfolio" className="text-muted text-sm font-medium tracking-wide uppercase hover:text-white transition-colors">Work</a></li>
        <li><a href="#services" className="text-muted text-sm font-medium tracking-wide uppercase hover:text-white transition-colors">Services</a></li>
      </ul>
      <a href="#contact" className="bg-primary hover:bg-primary-dim text-white px-5 py-2.5 rounded-full font-bold text-xs md:text-sm tracking-wide uppercase flex items-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95">
        Let's Work <ArrowRight className="w-4 h-4" />
      </a>
    </motion.nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8 px-5 md:px-10 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="font-display font-black text-lg tracking-wide text-white">
        Ravish<span className="text-primary">.Edit</span>
      </div>
      <p className="text-muted text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} Ravish Pal. Built for Growth.
      </p>
    </footer>
  );
}

export function VideoModal({ videoId, isShort, onClose }: { videoId: string | null, isShort: boolean, onClose: () => void }) {
  useEffect(() => {
    if (videoId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [videoId]);

  return (
    <AnimatePresence>
      {videoId && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-5"
        >
          <div 
            className={`relative w-full border border-border rounded-2xl overflow-hidden shadow-2xl bg-[#111] ${isShort ? 'max-w-[400px] aspect-[9/16]' : 'max-w-5xl aspect-video'}`}
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe 
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`} 
              className="w-full h-full"
              allow="autoplay; encrypted-media; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
