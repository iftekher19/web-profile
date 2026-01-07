import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import useLenis from './Hooks/useLenis';
import Cursor from './Components/Cursor';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Projects from './Components/Projects';
import DesignShowcase from './Components/DesignShowcase';
import Photography from './Components/Photography';
import Testimonials from './Components/Testimonials';
import Contact from './Components/Contact';
import Footer from './Components/Footer';

// Scroll Progress Indicator Component
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <>
      {/* Top Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-[100] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, #8B5CF6, #EC4899, #06B6D4)',
        }}
      />
      
      {/* Circular Progress Indicator */}
      <motion.div
        className="fixed z-50 bottom-8 right-8 w-14 h-14"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="6"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            style={{
              pathLength: scrollYProgress,
            }}
            strokeDasharray="283"
            strokeDashoffset="283"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        <motion.span
          className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [0, 1]) }}
        >
          <motion.span>
            {useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`)}
          </motion.span>
        </motion.span>
      </motion.div>
    </>
  );
};

// Section Navigation Dots
const SectionDots = ({ sections, activeSection }) => {
  return (
    <motion.div
      className="fixed z-50 flex-col hidden gap-4 -translate-y-1/2 right-8 top-1/2 lg:flex"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5 }}
    >
      {sections.map((section, index) => (
        <motion.a
          key={section.id}
          href={`#${section.id}`}
          className="relative flex items-center group"
          whileHover={{ scale: 1.2 }}
        >
          {/* Label */}
          <motion.span
            className="absolute px-3 py-1 text-xs text-white transition-opacity rounded-lg opacity-0 right-8 bg-white/10 backdrop-blur-sm whitespace-nowrap group-hover:opacity-100"
            initial={{ x: 10 }}
            whileHover={{ x: 0 }}
          >
            {section.label}
          </motion.span>
          
          {/* Dot */}
          <motion.div
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
              activeSection === section.id
                ? 'bg-purple-500 border-purple-500 scale-125'
                : 'border-white/30 hover:border-white/60'
            }`}
            animate={activeSection === section.id ? {
              boxShadow: ['0 0 0 0 rgba(139,92,246,0.4)', '0 0 0 10px rgba(139,92,246,0)'],
            } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.a>
      ))}
    </motion.div>
  );
};

// Scroll-triggered Section Wrapper
const ScrollSection = ({ children, id, className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`relative ${className}`}
      style={{ opacity, y, scale }}
    >
      {children}
    </motion.section>
  );
};

// Parallax Background Elements
const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const y3 = useTransform(scrollYProgress, [0, 1], ['0%', '70%']);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient Orbs with Parallax */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
          top: '-20%',
          right: '-10%',
          y: y1,
          rotate: rotate1,
        }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
          top: '30%',
          left: '-15%',
          y: y2,
          rotate: rotate2,
        }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%)',
          bottom: '10%',
          right: '5%',
          y: y3,
        }}
      />

      {/* Floating Geometric Shapes */}
      <motion.div
        className="absolute top-[20%] left-[10%] w-20 h-20 border border-purple-500/20 rounded-lg"
        style={{ y: y1, rotate: rotate1 }}
      />
      <motion.div
        className="absolute top-[40%] right-[15%] w-16 h-16 border border-cyan-500/20 rounded-full"
        style={{ y: y2, rotate: rotate2 }}
      />
      <motion.div
        className="absolute top-[60%] left-[20%] w-12 h-12 border border-pink-500/20"
        style={{ y: y3, rotate: rotate1 }}
      />
      <motion.div
        className="absolute top-[80%] right-[25%] w-24 h-24 border border-purple-500/10 rounded-2xl"
        style={{ y: y1, rotate: rotate2 }}
      />

      {/* Animated Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
        <motion.line
          x1="0%"
          y1="20%"
          x2="100%"
          y2="40%"
          stroke="white"
          strokeWidth="1"
          style={{ pathLength: scrollYProgress }}
        />
        <motion.line
          x1="100%"
          y1="60%"
          x2="0%"
          y2="80%"
          stroke="white"
          strokeWidth="1"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
    </div>
  );
};

// Scroll-triggered Text Reveal
const RevealText = ({ children, className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.3'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <motion.div ref={ref} className={className} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
};

// Magnetic Scroll Button
const ScrollToTop = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      className="fixed z-50 flex items-center justify-center w-12 h-12 text-white transition-colors border rounded-full bottom-8 left-8 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20"
      style={{ opacity }}
      onClick={scrollToTop}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </motion.svg>
    </motion.button>
  );
};

// Page Transition Overlay
const PageTransition = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#030014]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {/* Animated Logo/Loader */}
          <motion.div
            className="relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
          >
            <motion.div
              className="w-24 h-24 border-2 rounded-full border-purple-500/30"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute border-2 rounded-full inset-2 border-t-cyan-500 border-r-transparent border-b-transparent border-l-transparent"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute border-2 rounded-full inset-4 border-t-pink-500 border-r-transparent border-b-transparent border-l-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <motion.span
              className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              IA
            </motion.span>
          </motion.div>

          {/* Loading Text */}
          <motion.p
            className="absolute text-sm tracking-widest bottom-1/3 text-neutral-400"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            LOADING EXPERIENCE
          </motion.p>

          {/* Progress Bar */}
          <motion.div
            className="absolute bottom-1/4 w-48 h-0.5 bg-white/10 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Scroll Velocity Text
const ScrollVelocityText = () => {
  const { scrollY } = useScroll();
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    let lastScrollY = 0;
    let lastTime = Date.now();

    const unsubscribe = scrollY.on('change', (latest) => {
      const currentTime = Date.now();
      const timeDiff = currentTime - lastTime;
      const scrollDiff = Math.abs(latest - lastScrollY);
      
      if (timeDiff > 0) {
        setVelocity(Math.min(scrollDiff / timeDiff * 10, 100));
      }
      
      lastScrollY = latest;
      lastTime = currentTime;
    });

    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.div
      className="fixed left-0 z-40 overflow-hidden pointer-events-none top-1/2 whitespace-nowrap"
      style={{ opacity: velocity > 5 ? 0.1 : 0 }}
    >
      <motion.div
        className="flex gap-8 text-[150px] font-black text-white/5"
        animate={{ x: velocity > 0 ? [0, -1000] : 0 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        {Array(10).fill('IFTEKHER AHMED • CREATIVE DEVELOPER • ').map((text, i) => (
          <span key={i}>{text}</span>
        ))}
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const mainRef = useRef(null);
  
  // Initialize smooth scrolling
  useLenis();

  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'design', label: 'Design' },
    { id: 'photography', label: 'Photography' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: false,
      easing: 'ease-out-cubic',
      offset: 100,
    });

    // Intersection Observer for active section
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div data-theme="cinematic" className="min-h-screen overflow-x-hidden bg-[#030014]">
      {/* Page Transition Loader */}
      <PageTransition />

      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Section Navigation Dots */}
      <SectionDots sections={sections} activeSection={activeSection} />

      {/* Scroll To Top Button */}
      <ScrollToTop />

      {/* Scroll Velocity Text */}
      <ScrollVelocityText />

      {/* Custom Cursor */}
      <Cursor />
      
      {/* Noise Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-[100] opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Parallax Background */}
      <ParallaxBackground />

      {/* Main Content */}
      <Navbar activeSection={activeSection} />
      
      <main ref={mainRef}>
        <section id="hero">
          <Hero />
        </section>

        <ScrollSection id="about">
          <About />
        </ScrollSection>

        <ScrollSection id="projects">
          <Projects />
        </ScrollSection>

        <ScrollSection id="design">
          <DesignShowcase />
        </ScrollSection>

        <ScrollSection id="photography">
          <Photography />
        </ScrollSection>

        <ScrollSection id="testimonials">
          <Testimonials />
        </ScrollSection>

        <ScrollSection id="contact">
          <Contact />
        </ScrollSection>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;