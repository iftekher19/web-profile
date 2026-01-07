import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SiAdobephotoshop, 
  SiAdobeillustrator, 
  SiAdobelightroom,
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiFigma,
  SiSketch,
  SiBlender
} from 'react-icons/si';
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiNextjsFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import { FaPython } from "react-icons/fa";
import { FaCamera } from "react-icons/fa6";

const TechStack = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const tools = [
    { 
      name: 'React', 
      icon: <FaReact />, 
      level: 70,
      color: '#31A8FF',
      description: 'JavaScript library'
    },
    { 
      name: 'Node.js', 
      icon: <FaNodeJs />, 
      level: 70,
      color: '#31A8FF',
      description: 'scalable network applications'
    },
    { 
      name: 'JavaScript', 
      icon: <IoLogoJavascript />, 
      level: 70,
      color: '#F7DF1E',
      description: 'Programming language'
    },
    { 
      name: 'Next.js', 
      icon: <RiNextjsFill />, 
      level: 70,
      color: '#dddddd',
      description: 'React framework'
    },
    { 
      name: 'MongoDB', 
      icon: <SiMongodb />, 
      level: 70,
      color: '#12e112',
      description: 'NoSQL database'
    },
    { 
      name: 'Python', 
      icon: <FaPython />, 
      level: 80,
      color: '#3776AB',
      description: 'Programming & automation'
    },
    { 
      name: 'Photoshop', 
      icon: <SiAdobephotoshop />, 
      level: 90,
      color: '#31A8FF',
      description: 'Photo editing & manipulation'
    },
    { 
      name: 'Illustrator', 
      icon: <SiAdobeillustrator />, 
      level: 90,
      color: '#FF9A00',
      description: 'Vector graphics & logos'
    },
    { 
      name: 'Lightroom', 
      icon: <SiAdobelightroom />, 
      level: 90,
      color: '#31A8FF',
      description: 'Photo processing & color'
    },
    
    { 
      name: 'Premiere Pro', 
      icon: <SiAdobepremierepro />, 
      level: 40,
      color: '#9999FF',
      description: 'Video editing'
    },
    { 
      name: 'Photography', 
      icon: <FaCamera />, 
      level: 70,
      color: '#d2d2d2',
      description: 'Capturing moments'
    },
    
    { 
      name: 'After Effects', 
      icon: <SiAdobeaftereffects />, 
      level: 40,
      color: '#9999FF',
      description: 'Motion graphics'
    },
    { 
      name: 'Figma', 
      icon: <SiFigma />, 
      level: 60,
      color: '#F24E1E',
      description: 'UI/UX Design'
    },
    
  ];

  // Mouse tracking for glow effect
  const handleMouseMove = (e, element) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    element.style.setProperty('--mouse-x', `${x}px`);
    element.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div ref={ref}>
      <motion.div
        className="mb-16 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <span className="block mb-4 font-mono text-sm tracking-widest uppercase text-accent-primary">
          // Tools & Skills
        </span>
        <h3 className="mb-4 text-3xl font-bold text-white font-display md:text-4xl">
          Creative <span className="text-gradient">Arsenal</span>
        </h3>
        <p className="max-w-xl mx-auto text-neutral-400">
          The tools I use to bring creative visions to life
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {tools.map((tool, index) => (
          <motion.div
            key={tool.name}
            className="tool-card"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
            whileHover={{ y: -5 }}
          >
            {/* Icon */}
            <div 
              className="mb-4 text-4xl transition-all duration-300 group-hover:scale-110"
              style={{ color: tool.color }}
            >
              {tool.icon}
            </div>

            {/* Info */}
            <h4 className="mb-1 font-semibold text-white font-display">{tool.name}</h4>
            <p className="mb-4 text-xs text-neutral-500">{tool.description}</p>

            {/* Progress Bar */}
            <div className="relative h-1 overflow-hidden rounded-full bg-white/5">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ backgroundColor: tool.color }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${tool.level}%` } : {}}
                transition={{ duration: 1, delay: 0.5 + index * 0.1, ease: 'easeOut' }}
              />
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-neutral-500">Proficiency</span>
              <span className="font-mono text-xs" style={{ color: tool.color }}>{tool.level}%</span>
            </div>

            {/* Glow Effect */}
            <div 
              className="absolute inset-0 transition-opacity duration-500 opacity-0 pointer-events-none group-hover:opacity-100 rounded-2xl"
              style={{
                background: `radial-gradient(circle at center, ${tool.color}10 0%, transparent 70%)`
              }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TechStack;