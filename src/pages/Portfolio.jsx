import { Github, Linkedin } from "lucide-react";
import Navbar from "../components/Navbar";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100">
        <Navbar />
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-28 text-center">
        <div className="flex justify-center mb-8">
          <img
            src="/profile.jpg"
            alt="Patrick Rivera"
            className="w-36 h-36 md:w-44 md:h-44 rounded-full shadow-lg object-cover"
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Hi, I’m <span className="text-gray-500">Patrick Louis T. Rivera</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Full-Stack JavaScript Developer · Fresh Graduate · Lifelong Learner
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:patrickrivera.dev@gmail.com"
            className="px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition"
          >
            Contact Me
          </a>
          <a
            href="https://github.com/patlouis"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-gray-600 hover:border-gray-400 transition flex items-center gap-2"
          >
            <Github className="w-5 h-5" /> GitHub
          </a>
          <a
            href="https://linkedin.com/in/patrick-louis-t-rivera"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg border border-gray-600 hover:border-gray-400 transition flex items-center gap-2"
          >
            <Linkedin className="w-5 h-5" /> LinkedIn
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
        <div className="grid gap-10 md:grid-cols-2">
          {[
            {
              title: "E-Commerce Web App",
              desc: "A bookstore web app with authentication, CRUD APIs, and responsive UI.",
              tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
            },
            {
              title: "Employee Management System",
              desc: "CRUD system with departments, positions, and project management.",
              tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
            },
            {
              title: "Product Management System",
              desc: "Streamlined product & category management with secure backend.",
              tech: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
            },
            {
              title: "Skin Disease Classification",
              desc: "Deep learning model classifying 10 skin diseases with 83.75% accuracy.",
              tech: ["Python", "TensorFlow", "Keras"],
            },
          ].map((p, i) => (
            <div
              key={i}
              className="bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-400 mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-blue-500/20 text-blue-300 px-2 py-1 text-xs rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>
        <div className="grid md:grid-cols-2 gap-12 text-sm">
          {/* Languages */}
          <div>
            <h4 className="text-blue-400 font-semibold mb-3">Languages</h4>
            <div className="flex flex-wrap gap-2">
              {["JavaScript", "TypeScript", "Python", "Java", "Kotlin", "SQL", "HTML/CSS"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-md"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Databases */}
          <div>
            <h4 className="text-blue-400 font-semibold mb-3">Databases</h4>
            <div className="flex flex-wrap gap-2">
              {["MySQL", "Firebase", "MongoDB"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-green-500/20 text-green-300 rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks */}
          <div>
            <h4 className="text-blue-400 font-semibold mb-3">Frameworks</h4>
            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "Express.js", "NestJS", "Tailwind CSS", "Bootstrap"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-md"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-blue-400 font-semibold mb-3">Libraries & Tools</h4>
            <div className="flex flex-wrap gap-2">
              {[
                "Git",
                "GitHub",
                "VS Code",
                "Vite",
                "Postman",
                "Google Cloud",
                "TensorFlow",
                "Keras",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Background</h2>
        <div className="grid gap-12 text-center">
          <div>
            <h3 className="text-xl font-semibold">B.S. Computer Science</h3>
            <p className="text-gray-400">University of Santo Tomas · Cum Laude</p>
            <p className="text-sm text-gray-500">Dean’s List · 2021–2025 · Manila, PH</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Tech Developer Intern</h3>
            <p className="text-gray-400">Shoppable Business · Feb–May 2025</p>
            <p className="text-sm text-gray-500">
              Worked on serverless frameworks, SSR boilerplates, and open-source React UI components.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800 text-gray-500 text-sm">
        © {new Date().getFullYear()} Patrick Rivera · Built with React + Tailwind
      </footer>
    </div>
  );
}
