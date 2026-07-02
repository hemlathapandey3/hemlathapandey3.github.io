const GlowCard = ({ children, className = '', hoverColor = 'purple' }) => {
  const colorMap = {
    purple: 'hover:border-neon-purple/50 hover:shadow-neon-purple/10',
    pink: 'hover:border-neon-pink/50 hover:shadow-neon-pink/10',
    blue: 'hover:border-neon-blue/50 hover:shadow-neon-blue/10',
    green: 'hover:border-neon-green/50 hover:shadow-neon-green/10',
  };

  return (
    <div
      className={`
        bg-dark-800 border border-dark-600 rounded-2xl p-6
        transition-all duration-300 hover:shadow-xl
        ${colorMap[hoverColor] || colorMap.purple}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlowCard;
