import { skills } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';

const SkillCategory = ({ title, items, emoji, color }) => {
  const colorMap = {
    purple: 'border-neon-purple/30 text-neon-purple bg-neon-purple/5 hover:bg-neon-purple/15',
    pink: 'border-neon-pink/30 text-neon-pink bg-neon-pink/5 hover:bg-neon-pink/15',
    blue: 'border-neon-blue/30 text-neon-blue bg-neon-blue/5 hover:bg-neon-blue/15',
    green: 'border-neon-green/30 text-neon-green bg-neon-green/5 hover:bg-neon-green/15',
    yellow: 'border-neon-yellow/30 text-neon-yellow bg-neon-yellow/5 hover:bg-neon-yellow/15',
    orange: 'border-neon-orange/30 text-neon-orange bg-neon-orange/5 hover:bg-neon-orange/15',
  };

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 hover:border-dark-600/80 transition-all">
      <h3 className="text-sm font-display font-semibold text-gray-300 mb-3 flex items-center gap-2">
        <span>{emoji}</span>
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <span
            key={skill}
            className={`px-3 py-1.5 text-xs font-mono border rounded-lg transition-all cursor-default ${colorMap[color]}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const categories = [
    { title: "Languages", items: skills.languages, emoji: "📝", color: "purple" },
    { title: "AI / GenAI", items: skills.genai, emoji: "✨", color: "pink" },
    { title: "Backend & APIs", items: skills.backend, emoji: "⚡", color: "blue" },
    { title: "Data Engineering", items: skills.data, emoji: "📊", color: "yellow" },
    { title: "Cloud & Infra", items: skills.cloud, emoji: "☁️", color: "green" },
    { title: "CI/CD & Tools", items: skills.tools, emoji: "🔧", color: "orange" },
  ];

  return (
    <section id="skills" className="relative py-24 px-4">
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading
          title="Tech Stack"
          subtitle="Things I've convinced to work together (through sheer willpower and Stack Overflow)"
          emoji="🛠️"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <SkillCategory key={cat.title} {...cat} />
          ))}
        </div>

        {/* Fun progress bars */}
        <div className="mt-12 max-w-2xl mx-auto">
          <h3 className="text-sm font-display font-semibold text-gray-300 mb-4 text-center">
            Honest Skill Levels 📊
          </h3>
          <div className="space-y-3">
            {[
              { label: "Googling Error Messages", level: 99, color: "bg-neon-green" },
              { label: "Pretending to Understand Research Papers", level: 85, color: "bg-neon-purple" },
              { label: "Prompt Engineering", level: 92, color: "bg-neon-blue" },
              { label: "Explaining AI to Non-Tech People", level: 45, color: "bg-neon-yellow" },
              { label: "Waiting for Models to Train", level: 100, color: "bg-neon-pink" },
            ].map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-300 font-mono">{skill.label}</span>
                  <span className="text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${skill.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
