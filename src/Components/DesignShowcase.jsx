import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Keyboard, EffectCreative} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-creative';

const DESIGNS_DATA = [
  {
    id: 1,
    title: 'Cosmic Dreams',
    category: 'Photo Manipulation',
    tool: 'Photoshop',
    image: 'https://i.ibb.co.com/ym81PGQq/ad.jpg',
    likes: 342,
  },
  {
    id: 2,
    title: 'Geometric Fusion',
    category: 'Vector Art',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/CsKwcrTt/sky1.jpg',
    likes: 256,
  },
  {
    id: 3,
    title: 'Surreal Escape',
    category: 'Digital Art',
    tool: 'Photoshop',
    image: 'https://i.ibb.co.com/Pskn0pSy/bcpsc-logo-white.png',
    likes: 489,
  },
  {
    id: 4,
    title: 'Icon Universe',
    category: 'Icon Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/PvJLd6yC/full-hata.jpg',
    likes: 198,
  },
  {
    id: 5,
    title: 'Neon Vibes',
    category: 'Poster Design',
    tool: 'Photoshop',
    image: 'https://i.ibb.co.com/9mgHkhYj/portrait-young-woman-who-is-posing-covered-with-black-paintlljjih.jpg',
    likes: 367,
  },
  {
    id: 6,
    title: 'Nature Spirits',
    category: 'Illustration',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/cRLwrR4/rgb01.jpg',
    likes: 234,
  },
  {
    id: 7,
    title: 'Abstract Flow',
    category: 'Digital Collage',
    tool: 'Photoshop',
    image: 'https://i.ibb.co.com/WvP95KNd/wbhucijdccjsfhioerjguiihj.jpg',
    likes: 412,
  },
  {
    id: 8,
    title: 'Character World',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/0kCfj64/b-lu-01.jpg',
    likes: 289,
  },
  {
    id: 9,
    title: 'Alumni Design',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/hx6fjY9Y/bcpsc-alumni-01.jpg',
    likes: 289,
  },
  {
    id: 10,
    title: 'Creative Art',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/Q3TM6shs/sexc.jpg',
    likes: 289,
  },
  {
    id: 11,
    title: 'Demo Project',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/3ywx2Jch/DEMO2.jpg',
    likes: 289,
  },
  {
    id: 12,
    title: 'PK Design',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/KxHtBTqX/pk.jpg',
    likes: 289,
  },
  {
    id: 13,
    title: 'Sponsor File',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/BV0srvMm/sponsor-file.jpg',
    likes: 289,
  },
  {
    id: 14,
    title: 'Main File',
    category: 'Character Design',
    tool: 'Illustrator',
    image: 'https://i.ibb.co.com/tTkNCQZ6/main-file.jpg',
    likes: 289,
  },
];

const DesignCard = ({ design, index, isLiked, onSelect, onToggleLike }) => {
  const handleLikeClick = useCallback((e) => {
    e.stopPropagation();
    onToggleLike(design.id);
  }, [design.id, onToggleLike]);

  const handleZoomClick = useCallback((e) => {
    e.stopPropagation();
    onSelect(index);
  }, [index, onSelect]);

  return (
    <motion.div
      className="relative overflow-hidden cursor-pointer break-inside-avoid group rounded-2xl"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -5 }}
      onClick={() => onSelect(index)}
    >
      <div className="relative overflow-hidden">
        <img
          src={design.image}
          alt={design.title}
          loading="lazy"
          className="w-full transition-transform duration-500 group-hover:scale-105"
        />
        
        <div className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-t from-dark-300 via-transparent to-transparent group-hover:opacity-100" />

        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-xl ${
            design.tool === 'Photoshop' 
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
              : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
          }`}>
            {design.tool}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
          <motion.button
            className="flex items-center justify-center w-10 h-10 text-white transition-colors rounded-full bg-white/10 backdrop-blur-xl hover:bg-white/20"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleZoomClick}
            aria-label="View full size"
          >
            <ZoomIn className="w-5 h-5" />
          </motion.button>
          <motion.button
            className={`w-10 h-10 rounded-full backdrop-blur-xl flex items-center justify-center transition-colors ${
              isLiked
                ? 'bg-red-500 text-white'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLikeClick}
            aria-label={isLiked ? 'Unlike' : 'Like'}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
          <h4 className="mb-1 text-sm font-semibold text-white font-display">{design.title}</h4>
          <p className="text-xs text-neutral-400">{design.category}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Lightbox = ({ designs, selectedIndex, onClose, onSlideChange }) => {
  const swiperRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(selectedIndex);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleSlideChange = useCallback((swiper) => {
    setCurrentIndex(swiper.activeIndex);
    onSlideChange?.(swiper.activeIndex);
  }, [onSlideChange]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-300/98 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Close Button */}
      <motion.button
        className="absolute z-20 flex items-center justify-center w-12 h-12 text-white transition-colors rounded-full top-4 right-4 md:top-6 md:right-6 bg-white/10 hover:bg-white/20"
        onClick={onClose}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" />
      </motion.button>

      {/* Navigation Buttons */}
      <motion.button
        className="absolute z-20 items-center justify-center hidden w-12 h-12 text-white transition-colors -translate-y-1/2 rounded-full md:flex left-4 md:left-6 top-1/2 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
        onClick={() => swiperRef.current?.slidePrev()}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </motion.button>
      
      <motion.button
        className="absolute z-20 items-center justify-center hidden w-12 h-12 text-white transition-colors -translate-y-1/2 rounded-full md:flex right-4 md:right-6 top-1/2 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
        onClick={() => swiperRef.current?.slideNext()}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </motion.button>

      {/* Swiper */}
      <motion.div
        className="w-full h-full max-w-6xl px-4 py-16 md:px-20"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <Swiper
          modules={[Navigation, Keyboard, EffectCreativeEffect]}
          effect="creative"
          creativeEffect={{
            prev: {
              translate: ['-120%', 0, -500],
              opacity: 0,
              scale: 0.8,
            },
            next: {
              translate: ['120%', 0, -500],
              opacity: 0,
              scale: 0.8,
            },
          }}
          initialSlide={selectedIndex}
          slidesPerView={1}
          centeredSlides
          keyboard={{ enabled: true }}
          speed={500}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          onSlideChange={handleSlideChange}
          className="w-full h-full"
        >
          {designs.map((design) => (
            <SwiperSlide key={design.id} className="flex items-center justify-center">
              <div className="flex flex-col items-center justify-center h-full">
                <div className="relative max-h-[70vh] overflow-hidden rounded-2xl">
                  <img
                    src={design.image}
                    alt={design.title}
                    className="object-contain max-h-[70vh] rounded-2xl"
                  />
                </div>
                <motion.div 
                  className="mt-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="mb-2 text-xl font-bold text-white md:text-2xl font-display">
                    {design.title}
                  </h3>
                  <p className="text-sm text-neutral-400 md:text-base">
                    {design.category} • {design.tool}
                  </p>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* Counter */}
      <motion.div 
        className="absolute font-mono text-sm -translate-x-1/2 bottom-4 md:bottom-6 left-1/2 text-neutral-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {currentIndex + 1} / {designs.length}
      </motion.div>
    </motion.div>
  );
};

const DesignShowcase = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [likedItems, setLikedItems] = useState(new Set());

  const toggleLike = useCallback((id) => {
    setLikedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSelect = useCallback((index) => {
    setSelectedIndex(index);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  return (
    <section id="designs" className="relative overflow-hidden section-padding bg-dark-200">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.5) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} 
        />
      </div>

      <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="mb-12 text-center md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="block mb-4 font-mono text-sm tracking-widest uppercase text-accent-primary">
            // Creative Gallery
          </span>
          <h2 className="mb-4 text-3xl font-bold text-white font-display sm:text-4xl md:text-5xl lg:text-6xl">
            Design <span className="text-gradient">Showcase</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base text-neutral-400 md:text-lg">
            A curated collection of Photoshop & Illustrator works — from photo manipulation 
            to vector illustrations
          </p>
        </motion.header>

        {/* Masonry Grid */}
        <div className="gap-3 space-y-3 columns-2 sm:gap-4 sm:space-y-4 md:columns-3 lg:columns-4">
          {DESIGNS_DATA.map((design, index) => (
            <DesignCard
              key={design.id}
              design={design}
              index={index}
              isLiked={likedItems.has(design.id)}
              onSelect={handleSelect}
              onToggleLike={toggleLike}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <Lightbox
            designs={DESIGNS_DATA}
            selectedIndex={selectedIndex}
            onClose={handleClose}
            onSlideChange={setSelectedIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default DesignShowcase;