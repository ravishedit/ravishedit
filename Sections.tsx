import { motion } from 'motion/react';
import { Play, Film, Smartphone, Layers, Scissors, Share2, Image as ImageIcon, Search, Settings2, Send, Quote, Mail, Instagram, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

function Counter({ target, suffix = '' }: { target: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function Stats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-border border border-border rounded-2xl overflow-hidden mx-5 md:mx-10 mb-20 relative z-10 shadow-2xl">
      {[
        { value: 500, suffix: '+', label: 'Hours Edited' },
        { value: 150, suffix: '+', label: 'Projects Delivered' },
        { title: 'Top 1%', label: 'Retention Focus' },
        { title: 'Multi', label: 'Niche Experience' },
      ].map((stat, i) => (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          key={i} 
          className="bg-card py-9 px-6 text-center flex flex-col items-center justify-center h-full"
        >
          <div className="font-display font-black text-4xl md:text-5xl leading-none text-white">
            {stat.value ? <Counter target={stat.value} suffix={stat.suffix}/> : <span>{stat.title}</span>}
          </div>
          <div className="text-[0.7rem] font-semibold tracking-widest uppercase text-muted mt-3">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function Marquee() {
  const items = [
    "YouTube Video Editing", "Shorts & Reels Editing", "Motion Graphics", 
    "Content Repurposing", "Social Media Editing", "Thumbnail Strategy"
  ];
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="border-y border-border py-5 overflow-hidden bg-card flex">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
        className="flex whitespace-nowrap"
      >
        {duplicatedItems.map((item, i) => (
          <span key={i} className="font-display font-bold text-base tracking-[3px] uppercase text-muted px-10 flex-shrink-0 flex items-center">
            {item} <span className="text-primary ml-10">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function About({ openVideo }: { openVideo: (id: string, isShort: boolean) => void }) {
  return (
    <section id="about" className="py-24 px-5 md:px-10 bg-card">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="font-display text-[0.75rem] font-bold tracking-[3px] uppercase text-primary mb-5 flex items-center gap-2.5 before:content-[''] before:w-[30px] before:h-[2px] before:bg-primary">
            About Me
          </div>
          <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4.5rem)] uppercase leading-[0.9] tracking-tight mb-6">
            Storytelling.<br/><em className="text-primary not-italic">Psychology.</em><br/>Growth.
          </h2>
          <p className="text-muted leading-relaxed text-[0.95rem] max-w-[380px] mb-4">
            I don't just cut clips together. I craft stories that hook viewers from the first second and keep them engaged till the end. By understanding audience psychology and retention metrics, I help creators and brands grow faster.
          </p>
          <div className="mt-8">
            <a href="#contact" className="bg-primary hover:bg-primary-dim text-white px-8 py-3.5 rounded-full font-bold text-xs tracking-wide uppercase inline-flex items-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95">
              Start Now <span className="text-sm font-black leading-none">&rarr;</span>
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden aspect-video bg-[#1a1a1a] border border-border cursor-pointer group shadow-2xl"
          onClick={() => openVideo('_7yrwcUgJy8', false)}
        >
          <img 
            src="https://img.youtube.com/vi/_7yrwcUgJy8/maxresdefault.jpg" 
            alt="Psychology Sample Edit" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300"
            onError={(e) => { e.currentTarget.src = "https://img.youtube.com/vi/_7yrwcUgJy8/hqdefault.jpg" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[70px] h-[70px] rounded-full bg-primary flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-dim shadow-[0_0_40px_rgba(255,75,0,0.4)]">
              <Play className="w-6 h-6 ml-1 fill-current" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Services() {
  const servicesList = [
    { icon: Film, title: 'YouTube Video Editing', desc: 'High-retention long-form edits designed to beat the algorithm with prime pacing and sound.', featured: true, span: 2 },
    { icon: Smartphone, title: 'Shorts & Reels', desc: 'Vertical edits engineered for maximum scroll-stopping potential.', featured: false, span: 1 },
    { icon: Layers, title: 'Motion Graphics', desc: 'Custom animations to elevate your production value.', featured: false, span: 1 },
    { icon: Scissors, title: 'Content Repurposing', desc: 'Turn long podcasts into viral short-form assets.', featured: false, span: 1 },
    { icon: Share2, title: 'Social Media Editing', desc: 'Platform-specific edits tailored for TikTok & IG.', featured: false, span: 1 },
    { icon: ImageIcon, title: 'Thumbnail Strategy', desc: 'Collaborating on conceptualizing high CTR thumbnails that get the click immediately.', featured: true, span: 2 }
  ];

  return (
    <section id="services" className="py-24 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="font-display text-[0.75rem] font-bold tracking-[3px] uppercase text-primary mb-5 flex items-center gap-2.5 before:content-[''] before:w-[30px] before:h-[2px] before:bg-primary">
          What I Offer
        </div>
        <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase leading-[0.95] tracking-tight mb-12">
          Strategy, Production,<br/>Growth — <span className="text-primary">Covered.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[2px] bg-border border border-border rounded-xl overflow-hidden">
          {servicesList.map((srv, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-card p-8 flex flex-col gap-5 transition-colors duration-300 hover:bg-card-hover ${srv.featured ? 'md:col-span-2 bg-primary hover:bg-primary-dim text-white' : ''}`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${srv.featured ? 'bg-black/20 text-white' : 'bg-white/5 border border-white/10 text-primary'}`}>
                <srv.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-2xl uppercase leading-tight mb-3">{srv.title}</h3>
                <p className={`text-[0.9rem] leading-relaxed ${srv.featured ? 'text-white/85' : 'text-muted'}`}>{srv.desc}</p>
                {srv.featured && (
                  <span className="inline-block mt-5 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[0.65rem] font-bold tracking-widest uppercase">Select Tier</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Portfolio({ openVideo }: { openVideo: (id: string, isShort: boolean) => void }) {
  const longForms = [
    { id: 'QNwmMDSXZK4', title: 'Ravish Edit — Vol. 1', cat: 'Portfolio Video' },
    { id: 'GhPjLGp3ZuU', title: 'Ravish Edit — Vol. 2', cat: 'Portfolio Video' },
    { id: 'NVwfTp9QT8I', title: 'Ravish Edit — Vol. 3', cat: 'Portfolio Video' },
    { id: '_7yrwcUgJy8', title: 'Psychology / Self-Improvement', cat: 'Sample Edit' },
  ];

  const shorts = [
    { id: 'Uzk72upyzs8', title: 'Short #1', cat: 'Shorts & Reels' },
    { id: 'qndNZXQGfB0', title: 'Short #2', cat: 'Shorts & Reels' },
    { id: '7TuRqKg0REs', title: 'Short #3', cat: 'Shorts & Reels' },
  ];

  return (
    <section id="portfolio" className="py-24 px-5 md:px-10 bg-[#0c0c0c] border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="font-display text-[0.75rem] font-bold tracking-[3px] uppercase text-primary mb-5 flex items-center gap-2.5 before:content-[''] before:w-[30px] before:h-[2px] before:bg-primary">
          Selected Works
        </div>
        <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase leading-[0.95] tracking-tight mb-2">
          Work That <span className="text-primary">Speaks.</span>
        </h2>
        <p className="text-muted text-[0.9rem] mb-12">Tap any card to play instantly.</p>

        <h3 className="font-display font-bold text-xl uppercase tracking-widest text-white mb-6 flex items-center gap-3">
          <Film className="w-5 h-5 text-primary" /> Long Form Editing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {longForms.map((vid, i) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => openVideo(vid.id, false)}
              className="relative aspect-video rounded-2xl overflow-hidden border border-border bg-card group cursor-pointer"
            >
              <img 
                src={`https://img.youtube.com/vi/${vid.id}/maxresdefault.jpg`} 
                alt={vid.title}
                onError={(e) => { e.currentTarget.src = `https://img.youtube.com/vi/${vid.id}/hqdefault.jpg` }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-8">
                <span className="inline-block bg-primary px-3 py-1 rounded-full text-[0.65rem] font-bold tracking-widest uppercase mb-3 w-fit">
                  {vid.cat}
                </span>
                <h4 className="font-display font-extrabold text-xl md:text-2xl uppercase text-white leading-none">{vid.title}</h4>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 shadow-[0_0_40px_rgba(255,75,0,0.4)]">
                <Play className="w-6 h-6 text-white ml-1 fill-current" />
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="font-display font-bold text-xl uppercase tracking-widest text-white mb-6 flex items-center gap-3">
          <Smartphone className="w-5 h-5 text-primary" /> Shorts & Reels
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {shorts.map((vid, i) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => openVideo(vid.id, true)}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-border bg-card group cursor-pointer"
            >
              <img 
                src={`https://img.youtube.com/vi/${vid.id}/maxresdefault.jpg`} 
                alt={vid.title}
                onError={(e) => { e.currentTarget.src = `https://img.youtube.com/vi/${vid.id}/hqdefault.jpg` }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-5">
                <span className="inline-block bg-primary px-2.5 py-1 rounded-full text-[0.6rem] font-bold tracking-widest uppercase mb-2 w-fit">
                  {vid.cat}
                </span>
                <h4 className="font-display font-extrabold text-lg uppercase text-white leading-none">{vid.title}</h4>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 shadow-[0_0_30px_rgba(255,75,0,0.4)]">
                <Play className="w-5 h-5 text-white ml-0.5 fill-current" />
              </div>
            </motion.div>
          ))}
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={() => window.location.href='#contact'}
            className="aspect-[9/16] bg-primary border border-primary rounded-2xl flex flex-col items-center justify-center text-center p-6 cursor-pointer hover:bg-primary-dim transition-all duration-200 hover:scale-105 active:scale-95 group"
          >
            <div className="font-display font-black text-[clamp(1.5rem,3vw,2.5rem)] uppercase leading-[1.05] text-white mb-3">
              Want Results<br/>Like These?
            </div>
            <p className="text-white/80 text-[0.8rem] leading-relaxed mb-5">24h delivery. No fluff.</p>
            <span className="px-5 py-2.5 border border-white/40 rounded-full text-white font-semibold text-xs tracking-wide uppercase group-hover:bg-white group-hover:text-primary transition-colors">
              Let's Talk &rarr;
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    { icon: Search, title: 'Understand', desc: 'Dive deep into your brand, target audience, and channel retention goals.' },
    { icon: Scissors, title: 'Edit', desc: 'Crafting the narrative, cutting the fluff, and building extreme momentum.' },
    { icon: Settings2, title: 'Refine', desc: 'Adding sound design, smooth graphics, and grading for maximum impact.' },
    { icon: Send, title: 'Deliver', desc: 'You receive a high-retention, algorithm-ready video strictly on time.' },
  ];

  return (
    <section className="py-24 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="font-display text-[0.75rem] font-bold tracking-[3px] uppercase text-primary mb-5 flex items-center gap-2.5 before:content-[''] before:w-[30px] before:h-[2px] before:bg-primary">
          Workflow
        </div>
        <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase leading-[0.95] tracking-tight mb-16">
          The Editing <span className="text-primary">Process.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative">
          <div className="hidden md:block absolute top-[40px] left-[12%] right-[12%] h-[1px] bg-border z-0"></div>
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="font-display font-black text-6xl opacity-10 absolute -top-8 -left-4 md:left-auto md:top-auto mb-4">{`0${i+1}.`}</div>
              <div className="w-[80px] h-[80px] rounded-full bg-card border border-border flex items-center justify-center mb-6 text-primary shadow-2xl relative">
                <step.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display font-extrabold text-xl uppercase mb-3 text-white">{step.title}</h3>
              <p className="text-muted text-[0.85rem] leading-relaxed max-w-[240px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const testimonials = [
    { text: "Ravish completely transformed my channel's retention rate. His edits are sharp, engaging, and always delivered on time.", name: "Client Name", role: "YouTuber / Entrepreneur" },
    { text: "Finding an editor who actually understands audience psychology and pacing is hard. Ravish just gets it.", name: "Client Name", role: "Business Coach" }
  ];

  return (
    <section className="py-24 px-5 md:px-10 bg-card border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="font-display text-[0.75rem] font-bold tracking-[3px] uppercase text-primary mb-5 flex items-center gap-2.5 before:content-[''] before:w-[30px] before:h-[2px] before:bg-primary">
          Client Feedback
        </div>
        <h2 className="font-display font-black text-[clamp(2.5rem,6vw,4rem)] uppercase leading-[0.95] tracking-tight mb-12">
          What They <span className="text-primary">Say.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-dark p-8 md:p-10 rounded-[1.5rem] border border-border relative overflow-hidden"
            >
              <Quote className="w-12 h-12 text-primary/10 absolute top-8 right-8" />
              <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 relative z-10 font-medium">"{t.text}"</p>
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-border flex items-center justify-center shrink-0 text-white/50 text-xs uppercase tracking-widest font-bold">
                  DP
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-lg uppercase leading-none mb-1 text-white">{t.name}</h4>
                  <p className="text-muted text-[0.7rem] uppercase tracking-widest font-semibold">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("Please enter a valid email address format (e.g. name@domain.com).");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;
    
    if (!email) {
      setEmailError("Email is required.");
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address format (e.g. name@domain.com).");
      hasError = true;
    }

    if (hasError) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setEmail("");
      }, 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 px-5 md:px-10 relative overflow-hidden">
      <div className="max-w-5xl mx-auto bg-card rounded-[2.5rem] p-8 md:p-16 border border-border relative overflow-hidden shadow-2xl flex flex-col md:flex-row gap-16 md:gap-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,75,0,0.06) 0%, transparent 60%)' }}></div>
        
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <h2 className="font-display font-black text-[clamp(4rem,7vw,6rem)] uppercase leading-[0.85] tracking-tight mb-4">
            Let's <br/><span className="text-primary">Create.</span>
          </h2>
          <p className="text-muted text-[0.95rem] leading-relaxed mb-10 max-w-[320px]">
            Ready to transform your raw footage into viral content? Drop me a message and let's craft something exceptional.
          </p>
          
          <div className="flex flex-col gap-5">
            <a href="mailto:ravishbusiness50@gmail.com" className="flex items-center gap-5 hover:text-primary transition-colors text-white font-medium text-[0.95rem] group">
              <div className="w-12 h-12 rounded-full bg-dark border border-border flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail className="w-[18px] h-[18px]" />
              </div>
              ravishbusiness50@gmail.com
            </a>
            <a href="https://wa.me/919259338002" target="_blank" rel="noreferrer" className="flex items-center gap-5 hover:text-primary transition-colors text-white font-medium text-[0.95rem] group">
              <div className="w-12 h-12 rounded-full bg-dark border border-border flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <MessageCircle className="w-[18px] h-[18px]" />
              </div>
              +91 92593 38002
            </a>
            <a href="#" className="flex items-center gap-5 hover:text-primary transition-colors text-white font-medium text-[0.95rem] group">
              <div className="w-12 h-12 rounded-full bg-dark border border-border flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Instagram className="w-[18px] h-[18px]" />
              </div>
              @ravishedits
            </a>
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            <input type="text" placeholder="Name" className="w-full bg-dark border border-border rounded-xl px-6 py-4.5 focus:outline-none focus:border-primary/50 text-white placeholder-muted transition-colors text-[0.9rem]" />
            <div>
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={handleEmailChange}
                className={`w-full bg-dark border ${emailError ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary/50'} rounded-xl px-6 py-4.5 focus:outline-none text-white placeholder-muted transition-colors text-[0.9rem]`} 
              />
              {emailError && (
                <p className="text-red-500 text-[0.75rem] font-medium mt-1.5 ml-2">
                  {emailError}
                </p>
              )}
            </div>
            <textarea placeholder="Tell me about your project & goals" rows={5} className="w-full bg-dark border border-border rounded-xl px-6 py-4.5 focus:outline-none focus:border-primary/50 text-white placeholder-muted transition-colors resize-none text-[0.9rem]"></textarea>
            <button type="submit" disabled={isSubmitting || isSuccess} className={`w-full ${isSuccess ? 'bg-green-600 hover:bg-green-600' : 'bg-primary hover:bg-primary-dim'} text-white rounded-xl px-6 py-4.5 font-bold text-[0.8rem] tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] mt-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:active:scale-100`}>
              {isSubmitting ? (
                <>Sending... <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /></>
              ) : isSuccess ? (
                <>Message Sent! ✓</>
              ) : (
                <>Send Message <Send className="w-4 h-4" /></>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
