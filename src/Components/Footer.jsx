import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiDribbble, FiInstagram, FiLinkedin, FiMail, FiArrowUpRight } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Designs', href: '#designs' },
    { name: 'Photography', href: '#photography' },
  ];

  const socialLinks = [
    { icon: <FiGithub />, href: '#', label: 'GitHub' },
    { icon: <FiDribbble />, href: '#', label: 'Dribbble' },
    { icon: <FiInstagram />, href: '#', label: 'Instagram' },
    { icon: <FiLinkedin />, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer id="contact" className="bg-base-200 px-4 md:px-[5%] pt-20 pb-8 relative">
      {/* CTA Section */}
      <div 
        className="text-center pb-16 border-b border-base-300 mb-16"
        data-aos="fade-up"
      >
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          Let's work <span className="text-gradient">together</span>
        </h2>
        <p className="text-zinc-400 text-lg mb-10 max-w-md mx-auto">
          Have a project in mind? Let's create something amazing together.
        </p>
        <motion.a
          href="mailto:hello@portfolio.com"
          className="btn btn-gradient btn-lg rounded-full gap-4 px-8"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiMail className="text-xl" />
          hello@portfolio.com
          <FiArrowUpRight className="text-xl" />
        </motion.a>
      </div>

      {/* Footer Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 pb-16 border-b border-base-300">
        {/* Brand */}
        <div className="md:col-span-1">
          <a href="#home" className="font-display text-2xl font-extrabold inline-block mb-4">
            <span className="text-white">PORT</span>
            <span className="text-primary">FOLIO</span>
          </a>
          <p className="text-zinc-400 leading-relaxed">
            Creative designer & photographer crafting visual stories that inspire and connect.
          </p>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-1">
          <h4 className="font-display text-lg font-semibold text-white mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {footerLinks.map(link => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className="text-zinc-400 hover:text-primary transition-colors duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div className="md:col-span-1">
          <h4 className="font-display text-lg font-semibold text-white mb-6">Connect</h4>
          <div className="flex gap-3">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="w-12 h-12 rounded-full border border-base-300 flex items-center justify-center text-zinc-400 hover:text-primary hover:border-primary hover:bg-primary/10 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
        <p>© {currentYear} Portfolio. All rights reserved.</p>
        <p>Designed & Built with 💜</p>
      </div>

      {/* Back to Top */}
      <motion.a
        href="#home"
        className="fixed bottom-6 right-6 btn btn-circle btn-gradient shadow-lg z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        ↑
      </motion.a>
    </footer>
  );
};

export default Footer;