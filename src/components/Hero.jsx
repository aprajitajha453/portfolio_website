import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Terminal, Lock, Cpu } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 cyber-grid opacity-20"></div>
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse-slow"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-accent font-orbitron tracking-widest mb-4">FOUNDER @ UNI6CTF</h2>
            <h1 className="text-5xl md:text-7xl font-bold font-orbitron leading-tight mb-6">
              BUILDING THE <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">FUTURE</span> OF <br />
              <span className="text-accent">CYBERSECURITY</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mb-8">
              Cybersecurity Enthusiast | CTF Organizer | VAPT Learner | Founder @ UNI6CTF. 
              Focused on practical learning and real-world exposure.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link to="/projects" className="cyber-button inline-block text-center">
                View Projects
              </Link>
              <button className="px-6 py-2 border border-white/20 hover:border-white/40 transition-all rounded-sm font-orbitron text-sm">
                Download Resume
              </button>
            </div>
          </motion.div>
        </div>

        {/* Profile Image / Abstract Shape */}
        <motion.div 
          className="flex-1 relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
            {/* Rotating Rings */}
            <div className="absolute inset-0 border-2 border-accent/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-2 border-2 border-dashed border-accent/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
            
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-secondary to-primary border-4 border-accent shadow-neon overflow-hidden">
              <img 
                src={profileImg} 
                alt="Madhuresh Kumar Jha" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Floating Icons */}
          <div className="absolute top-0 right-10 animate-bounce">
            <Lock className="text-accent/60 w-8 h-8" />
          </div>
          <div className="absolute bottom-10 left-10 animate-pulse">
            <Terminal className="text-accent/60 w-8 h-8" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
