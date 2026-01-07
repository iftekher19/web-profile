// Framer Motion Variants

export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }
  },
};

export const fadeInDown = {
  initial: { opacity: 0, y: -60 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }
  },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: 1 }
  },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.6, ease: [0.6, 0.01, 0.05, 0.95] }
  },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

export const textReveal = {
  initial: { y: '100%', opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: { 
      duration: 1, 
      ease: [0.77, 0, 0.175, 1] 
    }
  },
};

export const slideInLeft = {
  initial: { x: -100, opacity: 0 },
  animate: { 
    x: 0, 
    opacity: 1,
    transition: { duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }
  },
};

export const slideInRight = {
  initial: { x: 100, opacity: 0 },
  animate: { 
    x: 0, 
    opacity: 1,
    transition: { duration: 0.8, ease: [0.6, 0.01, 0.05, 0.95] }
  },
};

export const imageReveal = {
  initial: { clipPath: 'inset(0 0 100% 0)' },
  animate: { 
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] }
  },
};

export const lineExpand = {
  initial: { scaleX: 0, originX: 0 },
  animate: { 
    scaleX: 1,
    transition: { duration: 1, ease: [0.77, 0, 0.175, 1] }
  },
};

// Magnetic button effect helper
export const magneticEffect = (e, element) => {
  const rect = element.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  
  return { x: x * 0.3, y: y * 0.3 };
};

// Parallax helper
export const parallaxY = (scrollY, speed = 0.5) => {
  return scrollY * speed;
};