import { ExternalLink, Github } from 'lucide-react';
import { projects, personalInfo } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';

const ProjectCard = ({ project }) => {
  const colorMap = {
    'neon-purple': {
      border: 'hover:border-neon-purple/50',
      shadow: 'hover:shadow-neon-purple/10',
      badge: 'border-neon-purple/30 text-neon-purple bg-neon-purple/10',
      accent: 'from-neon-purple/20',
    },
    'neon-blue': {
      border: 'hover:border-neon-blue/50',
      shadow: 'hover:shadow-neon-blue/10',
      badge: 'border-neon-blue/30 text-neon-blue bg-neon-blue/10',
      accent: 'from-neon-blue/20',
    },
    'neon-green': {
      border: 'hover:border-neon-green/50',
      shadow: 'hover:shadow-neon-green/10',
      badge: 'border-neon-green/30 text-neon-green bg-neon-green/10',
      accent: 'from-neon-green/20',
    },
    'neon-pink': {
      border: 'hover:border-neon-pink/50',
      shadow: 'hover:shadow-neon-pink/10',
      badge: 'border-neon-pink/30 text-neon-pink bg-neon-pink/10',
      accent: 'from-neon-pink/20',
    },
  };

  const colors = colorMap[project.color] || colorMap['neon-purple'];

  return (
    <div
      className={`
        group bg-dark-800 border border-dark-600 rounded-2xl p-6
        transition-all duration-300 hover:shadow-xl hover:scale-[1.02]
        ${colors.border} ${colors.shadow}
        relative overflow-hidden
      `}
    >
      {/* Gradient accent corner */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${colors.accent} to-transparent rounded-bl-[80px] opacity-0 group-hover:opacity-100 transition-opacity`} />

      <div className="relative">
        {/* Emoji + Title */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.emoji}</span>
            <h3 className="text-lg font-display font-bold text-white group-hover:gradient-text transition-all">
              {project.title}
            </h3>
          </div>
          <a
            href={project.link}
            className="p-2 text-gray-500 hover:text-white hover:bg-dark-700 rounded-lg transition-all opacity-0 group-hover:opacity-100"
          >
            <ExternalLink size={16} />
          </a>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`px-2.5 py-1 text-[10px] font-mono border rounded-md ${colors.badge}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-green/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading
          title="Projects"
          subtitle="Stuff I've built that didn't crash (in production, at least)"
          emoji="🚀"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* More projects teaser */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-mono mb-4">
            + many more that are hiding behind NDAs 🤫
          </p>
          <a
            href={personalInfo?.social?.github || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-dark-600 text-gray-400 rounded-full hover:border-neon-purple/50 hover:text-neon-purple hover:bg-neon-purple/5 transition-all text-sm"
          >
            <Github size={16} />
            See more on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
