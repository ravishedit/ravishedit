import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-end px-5 md:px-10 pb-16 relative pt-32">
      <div className="hero-bg"></div>
      <div className="hero-bg-grid"></div>
      <div className="hero-glyph">R</div>
      
      <div className="relative z-10 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase text-primary mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
          Video Editor & Content Strategist
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-[clamp(2.5rem,7vw,8rem)] leading-[0.92] tracking-tight uppercase"
        >
          Visuals That<br/><span className="text-primary">Retain</span><br/>Attention.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-base leading-relaxed text-muted max-w-md"
        >
          I help creators and brands turn raw footage into engaging content that drives attention, retention, and growth.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex gap-4 flex-wrap"
        >
          <a href="#portfolio" className="bg-primary hover:bg-primary-dim text-white px-8 py-3.5 rounded-full font-bold text-sm tracking-wide uppercase flex items-center gap-2.5 transition-all duration-200 hover:scale-105 active:scale-95">
            View My Work <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="bg-transparent hover:bg-white/5 border border-border hover:border-white/30 text-white px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide uppercase flex items-center gap-2.5 transition-all duration-200 hover:scale-105 active:scale-95">
            <MessageCircle className="w-4 h-4" /> Let's Work Together
          </a>
        </motion.div>
      </div>
    </section>
  );
}
