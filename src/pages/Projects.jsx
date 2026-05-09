import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Database, ShieldCheck } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Bank Management System',
      desc: 'A web-based application for managing bank accounts, including account creation, deposits, withdrawals, and balance management.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      icon: <Database className="text-accent" />
    },
    {
      title: 'ATM System',
      desc: 'A C++ based simulation of an ATM machine featuring PIN verification, balance checking, and withdrawal functionality.',
      tech: ['C++'],
      github: '#',
      live: '#',
      icon: <Code2 className="text-accent" />
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-6">
            FEATURED <span className="text-accent">PROJECTS</span>
          </h1>
          <p className="text-gray-400 text-lg">
            A selection of my technical projects covering web development, systems programming, and security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card flex flex-col h-full group"
            >
              <div className="h-48 bg-gradient-to-br from-secondary to-primary relative overflow-hidden flex items-center justify-center border-b border-white/5">
                <div className="absolute inset-0 cyber-grid opacity-10"></div>
                <div className="transform group-hover:scale-110 transition-transform duration-500">
                  {React.cloneElement(project.icon, { size: 64 })}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold font-orbitron mb-4 text-white group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6 flex-grow">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-sm text-xs font-medium text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a href={project.github} className="flex items-center gap-2 text-sm font-orbitron hover:text-accent transition-colors">
                    <FaGithub size={18} /> CODE
                  </a>
                  <a href={project.live} className="flex items-center gap-2 text-sm font-orbitron hover:text-accent transition-colors">
                    <ExternalLink size={18} /> LIVE DEMO
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Projects Placeholder */}
        <div className="mt-20 p-12 border-2 border-dashed border-white/5 rounded-3xl text-center">
          <ShieldCheck className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-500 font-orbitron">MORE PROJECTS IN DEVELOPMENT</h3>
          <p className="text-gray-600">Building next-gen security tools and learning platforms.</p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
