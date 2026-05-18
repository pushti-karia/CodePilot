// Navbar with logo and tagline
const Navbar = () => (
  <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between glass sticky top-0 z-50">
    <div className="flex items-center gap-3">
      {/* Logo icon */}
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
        CP
      </div>
      <div>
        <span className="text-lg font-semibold text-white tracking-tight">CodePilot</span>
        <p className="text-xs text-gray-400 leading-none mt-0.5">Understand code with AI</p>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full border border-gray-700">
        Powered by GPT
      </span>
    </div>
  </nav>
);

export default Navbar;
