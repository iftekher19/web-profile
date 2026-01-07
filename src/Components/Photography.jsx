import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Photography = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const photos = [
    {
      id: 1,
      title: 'Urban Nights',
      category: 'Street',
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800',
    },
    {
      id: 2,
      title: 'Mountain Peak',
      category: 'Landscape',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    },
    {
      id: 3,
      title: 'City Lights',
      category: 'Architecture',
      image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800',
    },
    {
      id: 4,
      title: 'Portrait Study',
      category: 'Portrait',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800',
    },
    {
      id: 5,
      title: 'Golden Hour',
      category: 'Nature',
      image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800',
    },
    {
      id: 6,
      title: 'Minimalist Space',
      category: 'Interior',
      image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=800',
    },
    {
      id: 7,
      title: 'Ocean Waves',
      category: 'Nature',
      image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800',
    },
    {
      id: 8,
      title: 'Fashion Editorial',
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800',
    },
    {
      id: 9,
      title: 'Neon Streets',
      category: 'Street',
      image: 'https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=800',
    },
    {
      id: 10,
      title: 'Desert Sunset',
      category: 'Landscape',
      image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800',
    },
  ];

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  const nextImage = () => setSelectedIndex((prev) => (prev + 1) % photos.length);
  const prevImage = () => setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);

  return (
    <section id="photography" className="section-padding bg-dark-primary">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="text-primary text-sm font-semibold uppercase tracking-[3px] mb-4 block">
            Photography
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient mb-4">
            Captured Moments
          </h2>
          <p className="text-zinc-400 text-lg">
            Through my lens, I capture the beauty in everyday moments
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative"
              data-aos="fade-up"
              data-aos-delay={index * 50}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => openLightbox(index)}
            >
              <img 
                src={photo.image} 
                alt={photo.title}
                className="w-full group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <span className="badge badge-primary badge-sm mb-2">{photo.category}</span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {photo.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedIndex !== null && (
            <motion.div
              className="fixed inset-0 bg-black/98 z-50 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Close Button */}
              <button 
                className="btn btn-circle btn-ghost text-white text-2xl absolute top-6 right-6 z-10"
                onClick={closeLightbox}
              >
                <FiX />
              </button>

              {/* Navigation */}
              <button 
                className="btn btn-circle glass text-white absolute left-6 top-1/2 -translate-y-1/2 z-10"
                onClick={prevImage}
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <button 
                className="btn btn-circle glass text-white absolute right-6 top-1/2 -translate-y-1/2 z-10"
                onClick={nextImage}
              >
                <FiChevronRight className="text-xl" />
              </button>

              {/* Image */}
              <motion.div
                key={selectedIndex}
                className="max-w-5xl max-h-[85vh] px-4"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
              >
                <img
                  src={photos[selectedIndex].image}
                  alt={photos[selectedIndex].title}
                  className="max-h-[75vh] mx-auto rounded-lg"
                />
                <div className="text-center mt-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {photos[selectedIndex].title}
                  </h3>
                  <span className="text-primary">{photos[selectedIndex].category}</span>
                </div>
              </motion.div>

              {/* Counter */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-400 text-sm">
                {selectedIndex + 1} / {photos.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Photography;