import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Download, MapPin, Calendar, Briefcase } from 'lucide-react';
import TechStack from './TechStack';
import Experience from './Experience';

const About = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative overflow-hidden section-padding"
    >
      {/* Section Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-300 via-dark-200 to-dark-300" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-block mb-4 font-mono text-sm tracking-widest uppercase text-accent-primary">
            // About Me
          </span>
          <h2 className="mb-6 text-4xl font-bold text-white font-display md:text-6xl">
            The Story Behind <span>The Code & The Camera</span> 
          {/* <span className="text-gradient">The Code & The Camera</span> */}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-neutral-400">
            Where creativity meets logic — blending design, photography, and modern development to craft seamless digital experiences.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid items-center gap-16 mb-32 lg:grid-cols-2 lg:gap-24">
          {/* Image Side */}
          <motion.div
            ref={imageRef}
            className="relative"
            style={{ y: imageY }}
          >
            <div className="relative">
              {/* Main Image Container */}
              <motion.div
                className="relative rounded-3xl overflow-hidden aspect-[4/5]"
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
                viewport={{ once: true }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-dark-300 via-transparent to-transparent" />
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-violet-600/20 via-transparent to-cyan-600/20 mix-blend-overlay" />

                {/* Actual Image */}
                <img
                  src="https://i.ibb.co.com/0y8mYQTH/akash.jpg"
                  alt="profile"
                  className="object-cover w-full h-full"
                />
              </motion.div>

              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-accent-primary/20 rounded-[32px] -z-10" />
              <div className="absolute -inset-8 border border-accent-primary/10 rounded-[40px] -z-10" />

              {/* Floating Info Cards */}
              <motion.div
                className="absolute p-4 border shadow-xl -right-8 top-1/4 bg-dark-50/90 backdrop-blur-xl border-white/10 rounded-2xl"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                animate={{ y: [-5, 5, -5] }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-black font-display">4+</div>
                    <div className="text-xs text-neutral-600">Years Experience</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute p-4 border shadow-xl -left-8 bottom-1/4 bg-dark-50/90 backdrop-blur-xl border-white/10 rounded-2xl"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                viewport={{ once: true }}
                animate={{ y: [5, -5, 5] }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-white">Bangladesh</div>
                    <div className="text-xs text-neutral-400">Based, Global</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div style={{ y: textY }}>
            <motion.span
              className="inline-flex items-center gap-2 mb-6 font-mono text-sm text-accent-primary"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="w-8 h-px bg-accent-primary" />
              WHO AM I
            </motion.span>

            <motion.h3
              className="mb-6 text-3xl font-bold leading-tight text-white font-display md:text-4xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              A passionate
              <span className="text-gradient"> MERN Developer, Designer & Photographer</span>
            </motion.h3>

            <motion.p
              className="mb-6 text-lg leading-relaxed text-neutral-400"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              I bring ideas to life through clean code, compelling visuals, and authentic photography. As a full stack MERN developer with a strong background in design, I love bridging the gap between creativity and functionality to build immersive digital experiences.
            </motion.p>

            <motion.p
              className="mb-8 text-lg leading-relaxed text-neutral-400"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Whether it's developing intuitive web applications, crafting impactful brand visuals, or capturing stories through a camera lens, my mission is simple — to create work that connects, inspires, and leaves a lasting impression.
            </motion.p>

            {/* Quick Info */}
            <motion.div
              className="grid grid-cols-2 gap-4 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              {[
                { icon: <Calendar className="w-5 h-5" />, label: 'Available', value: ' 2026' },
                { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Dhaka, Bangladesh' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-accent-primary">{item.icon}</div>
                  <div>
                    <div className="text-xs text-neutral-500">{item.label}</div>
                    <div className="font-medium text-white">{item.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="#contact"
                className="flex items-center gap-2 btn-glow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let's Collaborate
              </motion.a>

              {/* <motion.button
                className="flex items-center gap-2 px-6 py-4 text-white transition-all border rounded-full border-white/20 hover:bg-white/5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" />
                Download CV
              </motion.button> */}
            </motion.div>
          </motion.div>
        </div>

        {/* Experience Timeline */}
        <Experience />

        {/* Tech Stack */}
        <TechStack />
      </div>
    </section>
  );
};

export default About;