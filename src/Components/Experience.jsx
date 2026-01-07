import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const experiences = [
    {
      year: '2019',
      title: 'SSC',
      company: 'Bogura Cantonment Public School & College',
      description: 'Completed Secondary School Certificate with a focus on Science , achieving Gpa 5.00.',
      type: 'work',
    },
    {
      year: '2021',
      title: 'HSC',
      company: 'Adamjee Cantonment College',
      description: 'Completed Higher Secondary Certificate with a focus on Science, achieving Gpa 5.00.',
      type: 'work',
    },
    {
      year: '2022 — Present',
      title: 'BSC in Computer Science & Engineering',
      company: 'BRAC University, Dhaka',
      description: 'Pursuing a Bachelor of Science in Computer Science & Engineering, specializing in Python Programming and software engineering.',
      type: 'work',
    },
    {
      year: '2025',
      title: 'Web Development Bootcamp',
      company: 'Programming Hero',
      description: 'Completed an intensive web development bootcamp covering full-stack development, including MERN stack, responsive design, and modern web technologies.',
      type: 'education',
    },
    {
      year: '2016-Present',
      title: 'Graphic Design & Photography',
      company: 'Self-Taught',
      description: 'Developed skills in graphic design and photography through self-study and practical experience, creating visual content for various projects and clients.',
      type: 'education',
    },
  ];

  return (
    <div ref={ref} className="mb-32">
      <motion.div
        className="mb-16 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span className="block mb-4 font-mono text-sm tracking-widest uppercase text-accent-primary">
          // Education
        </span>
        <h3 className="text-3xl font-bold text-white font-display md:text-4xl">
          Education <span className="text-gradient">Timeline</span>
        </h3>
      </motion.div>

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline Line */}
        <motion.div
          className="absolute top-0 bottom-0 left-0 w-px md:left-1/2 bg-gradient-to-b from-transparent via-accent-primary/50 to-transparent"
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ originY: 0 }}
        />

        {/* Timeline Items */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 z-10 w-4 h-4 -translate-x-1/2 border-2 rounded-full md:left-1/2 bg-dark-300 border-accent-primary">
                <div className="absolute inset-0 rounded-full bg-accent-primary/50 animate-ping" />
              </div>

              {/* Content Card */}
              <div
                className={`ml-8 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                }`}
              >
                <motion.div
                  className="p-6 card-glass card-hover-glow"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent-primary/20">
                      {exp.type === 'work' ? (
                        <Briefcase className="w-4 h-4 text-accent-primary" />
                      ) : (
                        <GraduationCap className="w-4 h-4 text-accent-primary" />
                      )}
                    </div>
                    <span className="font-mono text-xs text-accent-primary">{exp.year}</span>
                  </div>
                  <h4 className="mb-1 text-xl font-bold text-white font-display">
                    {exp.title}
                  </h4>
                  <p className="mb-3 text-sm text-accent-secondary">{exp.company}</p>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;