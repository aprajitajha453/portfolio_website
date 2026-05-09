import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, Award } from 'lucide-react';

const Certifications = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const certs = [
    {
      title: 'Artificial Intelligence Foundations: Machine Learning',
      provider: 'LinkedIn',
      date: '2024',
      link: '#',
      category: 'AI'
    },
    {
      title: 'Secure Coding in C',
      provider: 'LinkedIn',
      date: '2024',
      link: '#',
      category: 'Cybersecurity'
    },
    {
      title: 'Communication Foundations',
      provider: 'LinkedIn',
      date: '2024',
      link: '#',
      category: 'Professional'
    },
    {
      title: 'JavaScript Bootcamp',
      provider: 'LetsUpgrade',
      date: '2023',
      link: '#',
      category: 'Programming'
    },
    {
      title: 'MongoDB Bootcamp',
      provider: 'LetsUpgrade',
      date: '2023',
      link: '#',
      category: 'Programming'
    },
    {
      title: 'Object Oriented Programming in C++ & Interview Preparation',
      provider: 'Udemy',
      date: '2023',
      link: '#',
      category: 'Programming'
    },
  ];

  const filteredCerts = certs.filter(cert => 
    cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cert.provider.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold font-orbitron mb-2">
              CERTIFICATIONS
            </h1>
            <p className="text-gray-400">Validating my technical expertise through industry recognized credentials.</p>
          </div>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Search certifications..."
              className="w-full bg-secondary border border-white/10 px-12 py-3 rounded-full focus:outline-none focus:border-accent transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredCerts.map((cert, index) => (
              <motion.div
                layout
                key={cert.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-8 group relative overflow-hidden"
              >
                {/* Glow Background */}
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  <Award size={80} className="text-accent" />
                </div>

                <span className="text-xs font-orbitron text-accent mb-4 block uppercase tracking-widest">{cert.provider}</span>
                <h3 className="text-xl font-bold text-white mb-6 pr-10">{cert.title}</h3>
                
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-gray-500 text-sm font-medium">{cert.date}</span>
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-accent hover:underline"
                  >
                    View Certificate <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCerts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No certifications found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Certifications;
