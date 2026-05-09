import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, Award } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const About = () => {
  const timeline = [
    {
      year: '2026',
      title: 'Founder @ UNI6CTF',
      desc: 'Launched UNI6CTF to provide practical cybersecurity exposure to students.',
      type: 'work'
    },
    {
      year: '2024',
      title: 'B.Tech in Computer Engineering',
      desc: 'Started Bachelor of Technology at GNA University.',
      type: 'edu'
    },
    {
      year: '2021',
      title: 'Manager @ SGARC',
      desc: 'Shree Ganesh Astrology and Research Centre.',
      type: 'work'
    },
  ];

  return (
    <div className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
          <motion.div 
            className="lg:w-1/3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass-card p-2 rounded-2xl overflow-hidden aspect-square">
                <img 
                  src={profileImg} 
                  alt="Madhuresh Kumar Jha" 
                  className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-2/3"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-8 text-center lg:text-left">
              ABOUT <span className="text-accent">ME</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I am Madhuresh Kumar Jha, a Cyber Security enthusiast and the Founder of UNI6CTF. 
              My mission is to facilitate practical cybersecurity learning through Capture The Flag (CTF) 
              competitions and real-world exposure.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Specializing in Digital Forensics, VAPT, and Bug Bounty, I am dedicated to building 
              a collaborative environment for the next generation of security researchers.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Education & Experience Section */}
          <div data-aos="fade-right">
            <h2 className="text-2xl font-bold font-orbitron mb-10 flex items-center gap-3">
              <Briefcase className="text-accent" /> EXPERIENCE & JOURNEY
            </h2>
            
            <div className="relative border-l-2 border-accent/30 ml-3 pl-8 space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-accent shadow-neon"></div>
                  <span className="text-accent font-orbitron text-sm mb-2 block">{item.year}</span>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education Details */}
          <div data-aos="fade-left">
            <h2 className="text-2xl font-bold font-orbitron mb-10 flex items-center gap-3">
              <GraduationCap className="text-accent" /> EDUCATION
            </h2>
            <div className="glass-card p-8 border-l-4 border-l-accent">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">GNA University</h3>
                  <p className="text-accent text-sm font-orbitron uppercase">B.Tech - Computer Engineering</p>
                </div>
                <span className="text-gray-500 text-sm">2024 - Present</span>
              </div>
              <p className="text-gray-400 mb-4">
                Focusing on Cybersecurity and Software Development. Active participant in Volleyball 
                and various technical clubs.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-xs text-accent">Cybersecurity</span>
                <span className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-xs text-accent">Volleyball</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
