import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Fingerprint } from 'lucide-react';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center"
        >
          <div className="relative mb-8">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Fingerprint size={64} className="text-accent shadow-neon" />
            </motion.div>
            <div className="absolute inset-0 border-2 border-accent/20 rounded-full scale-150 animate-ping"></div>
          </div>

          <div className="w-64">
            <div className="flex justify-between mb-2">
              <span className="text-xs font-orbitron text-accent">INITIALIZING SYSTEM...</span>
              <span className="text-xs font-orbitron text-accent">{progress}%</span>
            </div>
            <div className="h-1 bg-secondary rounded-full overflow-hidden border border-white/5">
              <motion.div 
                className="h-full bg-accent shadow-neon"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              ></motion.div>
            </div>
          </div>
          
          <div className="mt-8 text-[10px] font-orbitron text-gray-600 tracking-[0.2em] uppercase">
            Accessing Secure Portfolio Database // Madhuresh Kumar Jha
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
