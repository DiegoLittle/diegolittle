import { Cormorant_Garamond, DM_Mono } from 'next/font/google';
import './globals.scss';

import Cursor from './Cursor';
import Background from './Background';
import Nav from './Nav';
import Hero from './Hero';
import Stats from './Stats';
import Work from './Work';
import Skills from './Skills';
import Testimonials from './Testimonials';
import Contact from './Contact';
import Footer from './Footer';
import ClientEffects from './ClientEffects';

const cormorant = Cormorant_Garamond({
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-cormorant',
});

const dmMono = DM_Mono({
  weight: ['300', '400'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
});

export default function Design2() {
  return (
    <div className={`${cormorant.variable} ${dmMono.variable}`}>
      <Cursor />
      <Background />
      <div className="page">
        <Nav />
        <Hero />
        <Stats />
        <Work />
        <Skills />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
      <ClientEffects />
    </div>
  );
}
