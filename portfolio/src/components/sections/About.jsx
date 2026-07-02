import { aboutContent, personalInfo } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import GlowCard from '../ui/GlowCard';

const interests = [
  {
    emoji: "🏋️",
    title: "Working Out",
    desc: "Daily gym sessions — the only place where failures are called reps.",
    color: "border-neon-orange/30 hover:border-neon-orange/60",
    glow: "hover:shadow-neon-orange/10",
    tag: "text-neon-orange",
  },
  {
    emoji: "📚",
    title: "Reading Books",
    desc: "From AI research papers to fiction — always have a book on the nightstand.",
    color: "border-neon-purple/30 hover:border-neon-purple/60",
    glow: "hover:shadow-neon-purple/10",
    tag: "text-neon-purple",
  },
  {
    emoji: "✈️",
    title: "Travelling",
    desc: "Collecting passport stamps and debugging travel plans in equal measure.",
    color: "border-neon-blue/30 hover:border-neon-blue/60",
    glow: "hover:shadow-neon-blue/10",
    tag: "text-neon-blue",
  },
  {
    emoji: "🍳",
    title: "Cooking",
    desc: "Treating recipes like hyperparameters — always tweaking for better results.",
    color: "border-neon-green/30 hover:border-neon-green/60",
    glow: "hover:shadow-neon-green/10",
    tag: "text-neon-green",
  },
];

const About = () => {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading
          title="About Me"
          subtitle="The human behind the neural nets"
          emoji="👩‍💻"
        />

        {/* Main about card — avatar + bio side by side */}
        <GlowCard className="mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-neon-purple/10 to-transparent rounded-bl-[100px]" />

          <div className="relative flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* ── Anime-style avatar ── */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <div className="relative group">
                {/* Outer glow ring */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-neon-purple via-neon-pink to-neon-blue opacity-70 blur-sm group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-44 h-44 md:w-52 md:h-52 rounded-2xl overflow-hidden border-2 border-dark-700">
                  <img
                    src="/profile_dp.jpg"
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* ── Bio + stats ── */}
            <div className="flex-1">
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {aboutContent.intro}
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                {[
                  { label: "Years @ WDC", value: `${personalInfo.yearsExperience}+`, color: "text-neon-purple" },
                  { label: "Effort Saved", value: "80%", color: "text-neon-pink" },
                  { label: "$ Saved/yr", value: "$3M+", color: "text-neon-orange" },
                  { label: "Bugs Created", value: "N/A*", color: "text-neon-green" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 rounded-xl bg-dark-700/50">
                    <p className={`text-xl md:text-2xl font-bold font-display ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 font-mono">{stat.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-gray-400 mt-2 font-mono">
                * "Bugs Created" stat redacted for legal reasons
              </p>
            </div>
          </div>
        </GlowCard>

        {/* Fun facts grid */}
        <h3 className="text-lg font-display font-semibold text-center text-gray-300 mb-6">
          Fun Facts <span className="text-gray-400 text-sm font-mono">(accuracy not guaranteed)</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {aboutContent.funFacts.map((fact, index) => (
            <GlowCard
              key={index}
              className="flex items-start gap-3 hover:scale-[1.02] transition-transform cursor-default"
              hoverColor={['purple', 'pink', 'blue', 'green'][index % 4]}
            >
              <span className="text-2xl flex-shrink-0">{fact.emoji}</span>
              <p className="text-sm text-gray-300">{fact.text}</p>
            </GlowCard>
          ))}
        </div>

        {/* ── Life Outside Work ── */}
        <h3 className="text-lg font-display font-semibold text-center text-gray-300 mb-2">
          Life Outside Work 🌿
        </h3>
        <p className="text-center text-sm text-gray-400 font-mono mb-8">
          yes, I exist beyond the terminal
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {interests.map((item) => (
            <div
              key={item.title}
              className={`bg-dark-800 border ${item.color} rounded-2xl p-5 transition-all duration-300 hover:shadow-xl ${item.glow} hover:-translate-y-1`}
            >
              <div className="text-4xl mb-3">{item.emoji}</div>
              <h4 className={`font-display font-bold text-sm mb-2 ${item.tag}`}>{item.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
