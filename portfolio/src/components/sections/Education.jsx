import { GraduationCap, Award, BookOpen } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlowCard from '../ui/GlowCard';

const education = [
  {
    id: 1,
    degree: "M.E. Computer Science",
    institution: "BITS Pilani, K K Birla Goa Campus",
    period: "Nov 2020 – Jun 2022",
    gpa: "8.7",
    emoji: "🎓",
  },
  {
    id: 2,
    degree: "B.Tech Computer Science",
    institution: "Guru Gobind Singh Indraprastha University",
    period: "Aug 2016 – Oct 2020",
    gpa: "8.7",
    emoji: "🏫",
  },
];

const awards = [
  {
    id: 1,
    title: "Best Tutorial Award",
    event: "IEEE WINTECHCON 2025",
    description: "Lead Presenter — \"Fabricating the Future: GenAI-Powered Digital Twins\"",
    emoji: "🏆",
  },
  {
    id: 2,
    title: "Best Project Award",
    event: "WDC Innovation Bazaar 2025",
    description: "Legacy Code Modernization Platform — because even awards couldn't make Tcl cool",
    emoji: "🥇",
  },
];

const publications = [
  {
    id: 1,
    title: "Intrusion Detection System based on Machine and Deep Learning Models",
    venue: "HIS 2021",
    link: "https://link.springer.com/chapter/10.1007/978-3-030-96305-7_38",
  },
  {
    id: 2,
    title: "Anomaly Detection using Federated Learning",
    venue: "ICAIA, Springer",
    link: "https://link.springer.com/chapter/10.1007/978-981-15-4992-2_14",
  },
];

const Education = () => {
  return (
    <section id="education" className="relative py-24 px-4">
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <SectionHeading
          title="Education & Awards"
          subtitle="Proof that I occasionally learn things from sources other than Stack Overflow"
          emoji="🎓"
        />

        {/* Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {education.map((edu) => (
            <GlowCard key={edu.id} hoverColor="blue">
              <div className="flex items-start gap-3">
                <span className="text-3xl">{edu.emoji}</span>
                <div>
                  <h3 className="text-base font-display font-bold text-white">{edu.degree}</h3>
                  <p className="text-sm text-neon-purple font-medium">{edu.institution}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs font-mono text-gray-500">{edu.period}</span>
                    <span className="px-2 py-0.5 text-xs font-mono bg-neon-green/10 text-neon-green border border-neon-green/30 rounded-full">
                      GPA: {edu.gpa}
                    </span>
                  </div>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Awards */}
        <h3 className="text-lg font-display font-semibold text-center text-gray-300 mb-6 flex items-center justify-center gap-2">
          <Award size={20} className="text-neon-yellow" />
          Awards
          <span className="text-xs font-mono text-gray-500">(not hallucinated, I promise)</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {awards.map((award) => (
            <GlowCard key={award.id} hoverColor="pink">
              <div className="flex items-start gap-3">
                <span className="text-3xl">{award.emoji}</span>
                <div>
                  <h3 className="text-base font-display font-bold text-white">{award.title}</h3>
                  <p className="text-sm text-neon-pink font-medium">{award.event}</p>
                  <p className="text-xs text-gray-400 mt-1">{award.description}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        {/* Publications */}
        <h3 className="text-lg font-display font-semibold text-center text-gray-300 mb-6 flex items-center justify-center gap-2">
          <BookOpen size={20} className="text-neon-blue" />
          Publications
          <span className="text-xs font-mono text-gray-500">(peer-reviewed, unlike my tweets)</span>
        </h3>
        <div className="space-y-3">
          {publications.map((pub) => (
            <a
              key={pub.id}
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-dark-800 border border-dark-600 rounded-xl hover:border-neon-blue/40 hover:bg-dark-700/50 transition-all group"
            >
              <div className="flex items-start gap-3">
                <span className="text-lg">📄</span>
                <div>
                  <h4 className="text-sm font-medium text-gray-300 group-hover:text-neon-blue transition-colors">
                    {pub.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-mono mt-1">{pub.venue}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
