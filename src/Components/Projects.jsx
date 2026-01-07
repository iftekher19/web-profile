import React, { useRef, useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'Blood Donation Platform',
    image: 'https://i.ibb.co.com/QjdRb4qr/Screenshot-2025-12-27-052435.png',
    description: 'A full-stack web application connecting blood donors with recipients.',
    tags: ['React', 'MongoDB', 'Admin Panel'],
    year: '2026',
    accentColor: '#EC4899',
    liveUrl: 'https://response-team-9bbc2.web.app',
    githubUrl: 'https://github.com/iftekher19/Response-Team.git',
  },
  {
    id: 2,
    title: 'Table Together',
    image: 'https://i.ibb.co.com/WvKjhQzh/Screenshot-2025-11-19-141320.png',
    description: 'A collaborative dining platform for sharing meals.',
    tags: ['React', 'Firebase', 'Dashboard'],
    year: '2025',
    accentColor: '#10B981',
    liveUrl: 'https://plateshare-6602a.firebaseapp.com',
    githubUrl: 'https://github.com/iftekher19/B12-A10-Future-Box-client.git',
  },
  {
    id: 3,
    title: 'Next Mart',
    image: 'https://i.ibb.co.com/k6P33HRQ/Screenshot-2025-11-26-035025.png',
    description: 'E-commerce platform built with Next.js and deployed on Vercel.',
    tags: ['E-commerce', 'Next.js', 'Vercel'],
    year: '2025',
    accentColor: '#F59E0B',
    liveUrl: 'https://next-mart-client-ruddy.vercel.app',
    githubUrl: 'https://github.com/iftekher19/Next_Mart.git',
  },
  {
    id: 4,
    title: 'Warm Paws',
    image: 'https://i.ibb.co.com/M5GfB0MB/Screenshot-2025-11-20-042631.png',
    description: 'A pet shop web application',
    tags: ['pet shop', 'React', 'firebase'],
    year: '2025',
    accentColor: '#F59E0B',
    liveUrl: 'https://warmpaws-12ad1.web.app',
    githubUrl: 'https://github.com/iftekher19/WarmPaw-Client.git',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
};

const ProjectCard = ({ project, isHovered, onHover, onLeave }) => {
  const actionButtons = useMemo(
    () => [
      { href: project.liveUrl, icon: ExternalLink, label: 'View live site' },
      { href: project.githubUrl, icon: Github, label: 'View source code' },
    ],
    [project.liveUrl, project.githubUrl]
  );

  return (
    <motion.article
      variants={itemVariants}
      layout
      className="relative group"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="relative h-full overflow-hidden transition-colors duration-300 border rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border-white/10 hover:border-white/20">
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Action Buttons */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center gap-3"
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {actionButtons.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-12 h-12 text-white transition-all duration-200 border rounded-full bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white hover:text-black hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>

          <span className="absolute px-3 py-1 text-xs font-medium text-white rounded-full top-4 left-4 bg-black/50 backdrop-blur-sm">
            {project.year}
          </span>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium border rounded-full bg-white/5 text-neutral-400 border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="mb-2 text-xl font-semibold leading-tight text-white">
            {project.title}
          </h3>

          <p className="mb-4 text-sm leading-relaxed text-neutral-400">
            {project.description}
          </p>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition-colors hover:text-white group/link"
          >
            View Project
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        </div>

        {/* Accent Line */}
        <div
          className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 ease-out"
          style={{ backgroundColor: project.accentColor }}
        />
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const containerRef = useRef(null);
  const [hoveredProject, setHoveredProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  const handleHover = useCallback((id) => () => setHoveredProject(id), []);
  const handleLeave = useCallback(() => setHoveredProject(null), []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative overflow-hidden bg-[#030014] py-24 md:py-32"
      aria-labelledby="projects-heading"
    >
      {/* Background Glow */}
      <motion.div
        className="absolute top-0 left-1/3 w-[600px] h-[600px] rounded-full pointer-events-none opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
          y: backgroundY,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          className="mb-16 text-center md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-widest text-purple-400 uppercase border rounded-full bg-white/5 border-white/10">
            Web Projects
          </span>

          <h2
            id="projects-heading"
            className="text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500">
              Work
            </span>
          </h2>

          <p className="max-w-xl mx-auto mt-4 text-sm leading-relaxed md:text-base text-neutral-400 md:mt-6">
            A selection of modern web applications I've built using React and
            contemporary frontend tools.
          </p>
        </motion.header>

        {/* Projects Grid */}
        <motion.div
          className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <AnimatePresence mode="popLayout">
            {PROJECTS_DATA.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isHovered={hoveredProject === project.id}
                onHover={handleHover(project.id)}
                onLeave={handleLeave}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;