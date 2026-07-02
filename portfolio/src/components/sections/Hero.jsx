import { useState, useEffect } from 'react';
import { ChevronDown, Zap } from 'lucide-react';
import { personalInfo } from '../../data/content';
import TerminalBlock from '../ui/TerminalBlock';

const TypewriterText = ({ texts, speed = 100, deleteSpeed = 50, pauseTime = 2000 }) => {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentText.length) {
          setDisplayText(currentText.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (charIndex > 0) {
          setDisplayText(currentText.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, speed, deleteSpeed, pauseTime]);

  return (
    <span>
      {displayText}
      <span className="animate-blink border-r-2 border-neon-purple ml-0.5">&nbsp;</span>
    </span>
  );
};

const FloatingEmoji = ({ emoji, className }) => (
  <span className={`absolute text-3xl md:text-5xl select-none pointer-events-none ${className}`}>
    {emoji}
  </span>
);

const Hero = () => {
  const rotatingTexts = [
    "Building AI that actually works™",
    "Prompt whisperer 🪄",
    "Professional hallucination debugger",
    "Turning coffee into models ☕→🤖",
    "Making GPUs go brrr 🔥",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-neon-purple/20 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-pink/15 rounded-full blur-[120px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-64 h-64 bg-neon-blue/10 rounded-full blur-[80px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(192, 132, 252, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(192, 132, 252, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Floating emojis */}
      <FloatingEmoji emoji="🧠" className="top-[15%] left-[10%] animate-float opacity-40" />
      <FloatingEmoji emoji="🤖" className="top-[20%] right-[15%] animate-float-delayed opacity-30" />
      <FloatingEmoji emoji="⚡" className="bottom-[25%] left-[15%] animate-float-delayed opacity-35" />
      <FloatingEmoji emoji="🔮" className="bottom-[20%] right-[10%] animate-float opacity-25" />
      <FloatingEmoji emoji="✨" className="top-[40%] left-[5%] animate-bounce-slow opacity-20" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Name */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold mb-4 animate-slide-up">
          <span className="text-white">Hey, I'm </span>
          <span
            className="gradient-text glitch-text"
            data-text={personalInfo.name}
          >
            {personalInfo.name}
          </span>
        </h1>

        {/* Title */}
        <div className="flex items-center justify-center gap-2 mb-6 animate-slide-up">
          <Zap size={20} className="text-neon-yellow" />
          <h2 className="text-xl md:text-2xl font-display font-semibold text-gray-300">
            {personalInfo.title}
          </h2>
          <Zap size={20} className="text-neon-yellow" />
        </div>

        {/* Typewriter tagline */}
        <div className="h-12 flex items-center justify-center mb-10">
          <p className="text-lg md:text-xl text-gray-400 font-mono">
            <span className="text-neon-green">{'> '}</span>
            <TypewriterText texts={rotatingTexts} />
          </p>
        </div>

        {/* Terminal card */}
        <div className="max-w-xl mx-auto mb-10 animate-slide-up text-left">
          <TerminalBlock title="hemlatha@portfolio:~">
            <p>
              <span className="text-neon-green">$</span>{' '}
              <span className="text-neon-purple">whoami</span>
            </p>
            <p className="mt-1 text-gray-300">
              Staff Applied AI Engineer @ Western Digital • {personalInfo.yearsExperience}+ yrs of making machines less dumb
            </p>
            <p className="mt-2">
              <span className="text-neon-green">$</span>{' '}
              <span className="text-neon-purple">cat</span> motto.txt
            </p>
            <p className="mt-1 text-gray-300 italic">
              "{personalInfo.tagline}"
            </p>
            <p className="mt-2">
              <span className="text-neon-green">$</span>{' '}
              <span className="text-neon-purple">echo</span> $STATUS
            </p>
            <p className="mt-1 text-neon-green">
              ✅ Open to interesting opportunities & collabs
            </p>
          </TerminalBlock>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-neon-purple to-neon-pink text-white font-semibold rounded-full hover:shadow-xl hover:shadow-neon-purple/25 hover:scale-105 transition-all duration-300"
          >
            See My Work 🚀
          </a>
          <a
            href="#about"
            className="px-8 py-3 border border-neon-purple/40 text-neon-purple rounded-full hover:bg-neon-purple/10 hover:scale-105 transition-all duration-300"
          >
            About Me 👋
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={24} className="text-gray-400" />
      </div>
    </section>
  );
};

export default Hero;
