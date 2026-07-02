import { Mail, Github, MessageSquare } from 'lucide-react';
import { personalInfo } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import TerminalBlock from '../ui/TerminalBlock';

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative">
        <SectionHeading
          title="Let's Connect"
          subtitle="I promise I respond faster than a model training on a single GPU"
          emoji="📬"
        />

        {/* Terminal-style contact */}
        <div className="mb-8">
          <TerminalBlock title="contact@hemlatha:~">
            <p>
              <span className="text-neon-green">$</span>{' '}
              <span className="text-neon-purple">cat</span> contact_info.json
            </p>
            <div className="mt-2 text-gray-300 pl-2">
              <p>{'{'}</p>
              <p className="pl-4">
                <span className="text-neon-blue">"email"</span>:{' '}
                <span className="text-neon-green">"{personalInfo.email}"</span>,
              </p>
              <p className="pl-4">
                <span className="text-neon-blue">"location"</span>:{' '}
                <span className="text-neon-green">"{personalInfo.location}"</span>,
              </p>
              <p className="pl-4">
                <span className="text-neon-blue">"availability"</span>:{' '}
                <span className="text-neon-green">"Open to opportunities"</span>,
              </p>
              <p className="pl-4">
                <span className="text-neon-blue">"response_time"</span>:{' '}
                <span className="text-neon-green">"faster_than_inference"</span>
              </p>
              <p>{'}'}</p>
            </div>
            <p className="mt-2">
              <span className="text-neon-green">$</span>{' '}
              <span className="text-neon-purple">echo</span>{' '}
              <span className="text-gray-400">"Don't be a stranger! 👋"</span>
            </p>
          </TerminalBlock>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex flex-col items-center gap-3 p-6 bg-dark-800 border border-dark-600 rounded-2xl hover:border-neon-purple/50 hover:shadow-xl hover:shadow-neon-purple/10 transition-all group"
          >
            <div className="p-3 rounded-xl bg-neon-purple/10 text-neon-purple group-hover:scale-110 transition-transform">
              <Mail size={24} />
            </div>
            <span className="text-sm font-medium text-gray-300">Email Me</span>
            <span className="text-xs text-gray-400 font-mono">the classic way</span>
          </a>

          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-dark-800 border border-dark-600 rounded-2xl hover:border-neon-blue/50 hover:shadow-xl hover:shadow-neon-blue/10 transition-all group"
          >
            <div className="p-3 rounded-xl bg-neon-blue/10 text-neon-blue group-hover:scale-110 transition-transform">
              <MessageSquare size={24} />
            </div>
            <span className="text-sm font-medium text-gray-300">LinkedIn</span>
            <span className="text-xs text-gray-400 font-mono">let's be professional</span>
          </a>

          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-dark-800 border border-dark-600 rounded-2xl hover:border-neon-pink/50 hover:shadow-xl hover:shadow-neon-pink/10 transition-all group"
          >
            <div className="p-3 rounded-xl bg-neon-pink/10 text-neon-pink group-hover:scale-110 transition-transform">
              <Github size={24} />
            </div>
            <span className="text-sm font-medium text-gray-300">GitHub</span>
            <span className="text-xs text-gray-400 font-mono">where the code lives</span>
          </a>
        </div>

        {/* Fun CTA */}
        <div className="text-center p-8 bg-gradient-to-r from-neon-purple/10 via-neon-pink/10 to-neon-blue/10 border border-dark-600 rounded-2xl">
          <p className="text-lg font-display font-semibold text-white mb-2">
            Still here? I'm flattered. 🥹
          </p>
          <p className="text-sm text-gray-300 mb-6">
            Whether you want to build something cool, discuss AI over coffee, or just send me a meme — I'm all ears.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-neon-purple to-neon-pink text-white font-semibold rounded-full hover:shadow-xl hover:shadow-neon-purple/25 hover:scale-105 transition-all duration-300"
          >
            <Mail size={18} />
            Say Hello 👋
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
