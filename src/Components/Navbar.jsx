import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);

  const { scrollY } = useScroll();
  const navBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(3, 3, 4, 0)', 'rgba(3, 3, 4, 0.8)']
  );
  const navBlur = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(20px)']);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home', number: '01' },
    { name: 'About', href: '#about', number: '02' },
    { name: 'Work', href: '#projects', number: '03' },
    { name: 'Gallery', href: '#designs', number: '04' },
    { name: 'Contact', href: '#contact', number: '05' },
  ];

  const scrollToSection = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      window.lenis?.scrollTo(element);
    }
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 transition-all duration-500 ${
          isScrolled ? 'border-b border-white/5' : ''
        }`}
        style={{
          backgroundColor: navBackground,
          backdropFilter: navBlur,
        }}
      >
        <div className="flex items-center justify-between mx-auto max-w-7xl">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="relative z-10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl font-bold tracking-tight font-display">
              <span className="text-white">MD IFTEKHER</span>
              <span className="text-gradient">.</span>
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="items-center hidden gap-12 lg:flex">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="relative text-sm transition-colors duration-300 group text-neutral-400 hover:text-white"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="text-[10px] text-accent-primary font-mono mr-1 opacity-60 group-hover:opacity-100 transition-opacity">
                  {item.number}
                </span>
                {item.name}
                <span className="absolute left-0 w-0 h-px transition-all duration-300 -bottom-1 bg-gradient-to-r from-violet-500 to-cyan-500 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <motion.button
            className="items-center hidden gap-2 px-6 py-3 text-sm lg:flex btn-outline-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('#contact')}
          >
            Let's Talk
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            className="relative z-10 p-2 text-white lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-dark-300 lg:hidden"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
          >
            <nav className="text-center">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="overflow-hidden"
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="block py-4 text-5xl font-bold text-white transition-all duration-300 font-display md:text-6xl hover:text-gradient"
                  >
                    <span className="block mb-1 font-mono text-sm text-accent-primary">
                      {item.number}
                    </span>
                    {item.name}
                  </a>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;