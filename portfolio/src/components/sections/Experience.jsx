import { Briefcase } from 'lucide-react';
import { experience } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import GlowCard from '../ui/GlowCard';

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 px-4">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-neon-pink/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey (the parts I can talk about without an NDA)"
          emoji="💼"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-purple via-neon-pink to-neon-blue" />

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div key={exp.id} className="relative pl-16 md:pl-20">
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-6 w-4 h-4 rounded-full bg-dark-900 border-2 border-neon-purple shadow-lg shadow-neon-purple/30 z-10">
                  <div className="absolute inset-0.5 rounded-full bg-neon-purple animate-pulse" />
                </div>

                <GlowCard hoverColor={index % 2 === 0 ? 'purple' : 'pink'}>
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                        <span>{exp.emoji}</span>
                        {exp.role}
                      </h3>
                      <p className="text-neon-purple text-sm font-medium">{exp.company}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-dark-700 text-xs font-mono text-gray-300 border border-dark-600">
                      {exp.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm mb-4">{exp.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-neon-green mt-0.5 flex-shrink-0">▸</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </GlowCard>
              </div>
            ))}

            {/* "Before AI" joke entry */}
            <div className="relative pl-16 md:pl-20">
              <div className="absolute left-4 md:left-6 top-6 w-4 h-4 rounded-full bg-dark-900 border-2 border-gray-600 z-10" />
              <div className="p-6 border border-dashed border-gray-700 rounded-2xl bg-dark-800/30">
                <p className="text-gray-400 text-sm font-mono italic">
                  🕰️ Before this: Was a regular human who didn't talk to machines all day.
                  <br />
                  <span className="text-gray-500 text-xs">
                    (Loading more experience entries... just kidding, I'm only {new Date().getFullYear() - 2022 + 2} years into this)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
