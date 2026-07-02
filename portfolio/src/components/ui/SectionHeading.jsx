const SectionHeading = ({ title, subtitle, emoji }) => {
  return (
    <div className="text-center mb-16">
      <span className="text-4xl mb-4 block">{emoji}</span>
      <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text inline-block">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-gray-300 max-w-xl mx-auto text-sm md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
