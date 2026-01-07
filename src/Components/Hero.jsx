import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Sparkles, Play } from 'lucide-react';
import { textReveal, staggerContainer, fadeInUp } from '../Utils/animations';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const roles = ['Designer', 'Photographer', 'Creator', 'Storyteller'];

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-1/4 left-[10%] w-20 h-20 rounded-full bg-gradient-to-br from-violet-500/20 to-transparent blur-xl"
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/3 right-[15%] w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500/20 to-transparent blur-xl"
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 max-w-6xl px-4 mx-auto text-center"
        style={{ y, opacity, scale }}
      >
        {/* Top Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 border rounded-full bg-white/5 border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4 text-accent-primary" />
          <span className="text-sm text-neutral-400">Available for work</span>
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </motion.div>

        {/* Main Title */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mb-8"
        >
          {/* Line 1 */}
          <div className="overflow-hidden">
            <motion.div
              variants={textReveal}
              className="text-6xl font-bold tracking-tight font-display md:text-8xl lg:text-9xl"
            >
              <span className="text-white">Full Stack</span>
            </motion.div>
          </div>

          {/* Line 2 */}
          <div className="flex flex-wrap justify-center gap-4 overflow-hidden md:gap-8">
            <motion.div
              variants={textReveal}
              className="text-6xl font-bold tracking-tight font-display md:text-8xl lg:text-9xl"
            >
              <span className="text-transparent text-outline" style={{ WebkitTextStroke: '2px #8b5cf6' }}>
                MERN
              </span>
            </motion.div>
            <motion.div
              variants={textReveal}
              className="text-6xl font-bold tracking-tight font-display md:text-8xl lg:text-9xl text-gradient"
            >
              DEVELOPER
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Role Text */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-12 text-lg md:text-xl text-neutral-400"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <span className="w-12 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent" />
          <motion.span
            key={roles[0]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono"
          >
            Developer • Designer • Photographer
          </motion.span>
          <span className="w-12 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent" />
        </motion.div>

        {/* Description */}
        <motion.p
          className="max-w-2xl mx-auto mb-12 text-lg leading-relaxed text-neutral-400 md:text-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          Building engaging web experiences through MERN development, stunning design, and visual 
          storytelling — from Bangladesh to the world.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 md:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.a
            href="#projects"
            className="flex items-center gap-3 btn-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-cursor="pointer"
          >
            Explore My Work
            <ArrowDownRight className="w-5 h-5" />
          </motion.a>

          {/* <motion.button
            className="flex items-center gap-3 px-8 py-4 text-white transition-all duration-300 border rounded-full border-white/20 hover:bg-white/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-cursor="pointer"
          >
            <Play className="w-5 h-5" />
            Watch Showreel
          </motion.button> */}
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="flex flex-wrap justify-center gap-8 pt-12 mt-20 border-t md:gap-16 border-white/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {[
            { number: '10+', label: 'Projects Completed' },
            // { number: '50+', label: 'Happy Clients' },
            { number: '1+', label: 'Years Experience' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + index * 0.1 }}
            >
              <div className="mb-2 text-4xl font-bold font-display md:text-5xl text-gradient">
                {stat.number}
              </div>
              <div className="text-sm text-neutral-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute flex flex-col items-center gap-4 -translate-x-1/2 bottom-10 left-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-widest uppercase origin-center rotate-90 translate-x-8 text-neutral-500">
          Scroll
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-accent-primary to-transparent" />
      </motion.div>

      {/* Decorative Corner Elements */}
      <div className="absolute w-20 h-20 border-t border-l top-8 left-8 border-white/10" />
      <div className="absolute w-20 h-20 border-b border-r bottom-8 right-8 border-white/10" />
    </section>
  );
};

export default Hero;