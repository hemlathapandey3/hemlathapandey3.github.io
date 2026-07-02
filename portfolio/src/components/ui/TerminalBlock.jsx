const TerminalBlock = ({ children, title = "terminal" }) => {
  return (
    <div className="bg-dark-900 border border-dark-600 rounded-xl overflow-hidden font-mono text-sm">
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-dark-800 border-b border-dark-600">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-2 text-xs text-gray-500">{title}</span>
      </div>
      {/* Terminal body */}
      <div className="p-4 text-gray-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
};

export default TerminalBlock;
