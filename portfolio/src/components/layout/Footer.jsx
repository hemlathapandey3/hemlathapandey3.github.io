import { useState, useEffect } from 'react';
import { Heart, Github, Linkedin } from 'lucide-react';
import { personalInfo, footerQuotes } from '../../data/content';

const Footer = () => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(footerQuotes[Math.floor(Math.random() * footerQuotes.length)]);
  }, []);

  return (
    <footer className="relative bg-dark-900 border-t border-dark-600">
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* Random AI quote */}
          <p className="text-sm text-gray-400 italic text-center max-w-lg font-mono">
            "{quote}"
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-neon-purple hover:bg-neon-purple/10 rounded-lg transition-all"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-neon-blue hover:bg-neon-blue/10 rounded-lg transition-all"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-gray-600 flex items-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name}. Made with{' '}
            <Heart size={12} className="text-neon-pink animate-pulse" /> and a sprinkle of AI magic.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
