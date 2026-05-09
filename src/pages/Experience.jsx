import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { motion as m } from 'framer-motion';

const ExperienceCard = ({ role, company, duration, desc, index }) => (
  <m.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="glass-card p-8 relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
      <Briefcase size={80} />
    </div>

    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
      <div>
        <h3 className="text-2xl font-bold font-orbitron text-accent mb-1 uppercase tracking-tight">{role}</h3>
        <p className="text-white font-medium flex items-center gap-2">
          {company}
        </p>
      </div>
      <div className="flex flex-col items-start md:items-end">
        <span className="flex items-center gap-2 text-sm text-gray-400 font-orbitron">
          <Calendar size={14} className="text-accent" /> {duration}
        </span>
      </div>
    </div>

    <ul className="space-y-3">
      {desc.map((item, i) => (
        <li key={i} className="flex gap-3 text-gray-400">
          <span className="text-accent mt-1.5">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </m.div>
);

const Experience = () => {
  const experiences = [
    {
      role: 'CEO & Founder',
      company: 'UNI6CTF',
      duration: 'Jan 2026 – Present',
      desc: [
        'Organized cybersecurity competitions (CTFs) with 750+ participants.',
        'Managed and secured CTF infrastructure and cloud deployments.',
        'Led a team in event planning, challenge development, and platform management.',
        'Built a comprehensive cybersecurity learning platform for students.',
      ]
    },
    {
      role: 'Manager',
      company: 'SHREE GANESH ASTROLOGY AND RESEARCH CENTRE',
      duration: 'Jan 2021 – Present',
      desc: [
        'Managed operational workflows and research coordination.',
        'Oversaw project timelines and team management.',
      ]
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16">
          <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-6 uppercase">
            PROFESSIONAL <span className="text-accent">EXPERIENCE</span>
          </h1>
          <p className="text-gray-400 text-lg">
            My professional journey combines leadership roles with deep technical expertise in 
            cybersecurity and infrastructure management.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={index} {...exp} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
