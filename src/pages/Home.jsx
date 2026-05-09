import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { Shield, Target, Award, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const stats = [
    { label: 'Participants', value: '750+', icon: <Users /> },
    { label: 'Teams', value: '380+', icon: <Target /> },
    { label: 'Certifications', value: 'Multiple', icon: <Award /> },
    { label: 'CTF Organizer', value: 'Founder', icon: <Shield /> },
  ];

  return (
    <div className="bg-primary min-h-screen">
      <Hero />
      
      {/* Stats Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 glass-card group"
              >
                <div className="flex justify-center mb-4 text-accent group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold font-orbitron mb-2">{stat.value}</h3>
                <p className="text-gray-400 text-sm uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold font-orbitron text-center mb-16">
            CORE <span className="text-accent">SPECIALIZATION</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'VAPT', desc: 'Vulnerability Assessment and Penetration Testing' },
              { title: 'Digital Forensics', desc: 'Analyzing and recovering digital evidence' },
              { title: 'Web Security', desc: 'Securing web applications from attacks' },
              { title: 'Bug Bounty', desc: 'Identifying and reporting security flaws' },
              { title: 'OSINT', desc: 'Open Source Intelligence gathering' },
              { title: 'Purple Teaming', desc: 'Collaborative security defense and offense' },
            ].map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="p-8 glass-card border-l-4 border-l-accent"
              >
                <h3 className="text-xl font-bold font-orbitron mb-4 text-accent">{skill.title}</h3>
                <p className="text-gray-400">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Featured Projects Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-4">
                LATEST <span className="text-accent">PROJECTS</span>
              </h2>
              <p className="text-gray-400">Innovative solutions in security and development.</p>
            </div>
            <Link to="/projects" className="text-accent font-orbitron text-sm hover:underline hidden md:block">
              VIEW ALL PROJECTS →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 group">
              <h3 className="text-xl font-bold font-orbitron mb-2 group-hover:text-accent transition-colors">Bank Management System</h3>
              <p className="text-gray-400 mb-4">Secure web application for banking operations.</p>
              <div className="flex gap-2">
                <span className="text-[10px] bg-accent/10 px-2 py-1 rounded-sm text-accent">JS</span>
                <span className="text-[10px] bg-accent/10 px-2 py-1 rounded-sm text-accent">FIREBASE</span>
              </div>
            </div>
            <div className="glass-card p-8 group">
              <h3 className="text-xl font-bold font-orbitron mb-2 group-hover:text-accent transition-colors">ATM System</h3>
              <p className="text-gray-400 mb-4">C++ simulation of secure ATM transactions.</p>
              <div className="flex gap-2">
                <span className="text-[10px] bg-accent/10 px-2 py-1 rounded-sm text-accent">C++</span>
                <span className="text-[10px] bg-accent/10 px-2 py-1 rounded-sm text-accent">ALGORITHMS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="glass-card p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 cyber-grid opacity-10"></div>
            <h2 className="text-3xl md:text-5xl font-bold font-orbitron mb-6 relative z-10">
              READY TO <span className="text-accent">SECURE</span> THE FUTURE?
            </h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto relative z-10">
              I'm always open to new projects, collaborations, or security discussions. 
              Let's build something safe together.
            </p>
            <Link to="/contact" className="cyber-button inline-block relative z-10">
              LET'S TALK
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
