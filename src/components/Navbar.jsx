export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/40 backdrop-blur-md border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Name */}
        <a href="#hero" className="text-lg font-bold text-blue-400">
          Patrick Rivera
        </a>

        {/* Links */}
        <div className="flex gap-6 text-gray-300 text-sm">
          <a href="#projects" className="hover:text-blue-400 transition">
            Projects
          </a>
          <a href="#skills" className="hover:text-blue-400 transition">
            Skills
          </a>
          <a href="#background" className="hover:text-blue-400 transition">
            Background
          </a>
          <a
            href="mailto:patrickrivera.dev@gmail.com"
            className="hover:text-blue-400 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
