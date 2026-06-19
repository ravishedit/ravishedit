import { useState } from 'react';
import { Preloader, Navbar, Footer, VideoModal } from './components/Layout';
import { Hero } from './components/Hero';
import { Stats, Marquee, About, Services, Portfolio, Process, Testimonials, Contact } from './components/Sections';

export default function App() {
  const [modalData, setModalData] = useState<{ id: string, isShort: boolean } | null>(null);

  const openVideo = (id: string, isShort: boolean) => {
    setModalData({ id, isShort });
  };

  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Marquee />
        <About openVideo={openVideo} />
        <Services />
        <Portfolio openVideo={openVideo} />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <VideoModal 
        videoId={modalData?.id || null} 
        isShort={modalData?.isShort || false}
        onClose={() => setModalData(null)} 
      />
    </>
  );
}
