import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Code, Globe, UserCheck } from 'lucide-react';

const SkillBar = ({ name, level, delay }) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <span className="text-sm font-medium text-gray-300">{name}</span>
      <span className="text-sm font-orbitron text-accent">{level}%</span>
    </div>
    <div className="w-full bg-secondary rounded-full h-2 border border-white/5 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1, delay }}
        className="bg-accent h-full shadow-neon"
      ></motion.div>
    </div>
  </div>
);

const Skills = () => {
  const categories = [
    {
      title: 'Cybersecurity',
      icon: <Shield className="text-accent" />,
      skills: [
        { name: 'VAPT', level: 90 },
        { name: 'Digital Forensics', level: 85 },
        { name: 'Web Security', level: 92 },
        { name: 'Bug Bounty', level: 80 },
        { name: 'OSINT', level: 88 },
        { name: 'CTF Development', level: 95 },
      ]
    },
    {
      title: 'Programming',
      icon: <Code className="text-accent" />,
      skills: [
        { name: 'JavaScript', level: 85 },
        { name: 'React.js', level: 80 },
        { name: 'C++', level: 75 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Firebase', level: 82 },
      ]
    },
    {
      title: 'Other Skills',
      icon: <UserCheck className="text-accent" />,
      skills: [
        { name: 'Leadership', level: 95 },
        { name: 'Event Management', level: 90 },
        { name: 'Communication', level: 88 },
        { name: 'Team Collaboration', level: 92 },
      ]
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-6">
            TECHNICAL <span className="text-accent">SKILLS</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise in cybersecurity, software development, 
            and leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="glass-card p-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg">
                  {cat.icon}
                </div>
                <h2 className="text-xl font-bold font-orbitron">{cat.title}</h2>
              </div>
              
              <div className="space-y-2">
                {cat.skills.map((skill, skillIdx) => (
                  <SkillBar 
                    key={skillIdx} 
                    name={skill.name} 
                    level={skill.level} 
                    delay={skillIdx * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
