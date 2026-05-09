import { Link } from 'react-router-dom';
import { ArrowUp, Shield, Cpu } from 'lucide-react';
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-secondary/80 border-t border-accent/20 py-12 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-6 group">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-accent/20 rounded-lg rotate-45 border border-accent/50"></div>
                <Shield className="w-5 h-5 text-accent relative z-10" />
              </div>
              <span className="text-xl font-orbitron font-black tracking-tighter bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
                MADHURESH
              </span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              Founder of UNI6CTF. Cybersecurity enthusiast focused on practical learning, 
              VAPT, and building a stronger security community.
            </p>
            <div className="flex space-x-4">
              <a href="https://github.com/madhuresh453" target="_blank" rel="noopener noreferrer" className="p-2 glass-card hover:text-accent transition-colors"><FaGithub size={20} /></a>
              <a href="https://www.linkedin.com/in/madhuresh453/" target="_blank" rel="noopener noreferrer" className="p-2 glass-card hover:text-accent transition-colors"><FaLinkedin size={20} /></a>
              <a href="https://wa.me/916239015723" target="_blank" rel="noopener noreferrer" className="p-2 glass-card hover:text-accent transition-colors"><FaWhatsapp size={20} /></a>
              <a href="mailto:madhuresh453@gmail.com" className="p-2 glass-card hover:text-accent transition-colors"><FaEnvelope size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-orbitron font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link to="/projects" className="hover:text-accent transition-colors">Projects</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-orbitron font-bold mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get the latest security updates and CTF news.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-primary border border-white/10 px-4 py-2 rounded-l-sm focus:outline-none focus:border-accent w-full text-sm"
              />
              <button className="bg-accent text-white px-4 py-2 rounded-r-sm hover:bg-accent/80 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Madhuresh Kumar Jha. All Rights Reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="p-3 bg-accent/10 border border-accent/20 rounded-full hover:bg-accent hover:text-white transition-all group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
