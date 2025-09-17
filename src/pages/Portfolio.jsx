import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-6 py-12">
      {/* Header */}
      <header className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Patrick Louis T. Rivera</h1>
        <p className="text-lg text-gray-600 mb-6">
          Software Developer • Full-Stack JavaScript • Fresh Graduate
        </p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" asChild>
            <a href="mailto:patrickrivera.dev@gmail.com" className="flex gap-2">
              <Mail className="w-4 h-4" /> Email
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://github.com/patlouis"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-2"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href="https://linkedin.com/in/patrick-louis-t-rivera"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-2"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </Button>
        </div>
      </header>

      {/* Education */}
      <section className="max-w-4xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold mb-6">Education</h2>
        <Card>
          <CardContent>
            <h3 className="font-semibold">
              University of Santo Tomas – Manila, PH
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              Bachelor of Science in Computer Science, Cum Laude (Aug. 2021 – June 2025)
            </p>
            <p className="text-gray-700">
              Dean’s List: 2021–2022 (1st Term), 2023–2024 (2nd Term), 2024–2025 (1st & 2nd Term)
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Relevant Coursework: Data Structures and Algorithms, Software Engineering, Web Application Development, Database Management, Object Oriented Programming, Mobile Programming, Artificial Intelligence
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Experience */}
      <section className="max-w-4xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold mb-6">Experience</h2>
        <Card>
          <CardContent>
            <h3 className="font-semibold">
              Tech Developer Intern – Shoppable Business
            </h3>
            <p className="text-sm text-gray-600 mb-4">Feb. 2025 – May 2025 | Makati City, PH</p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Created a reference implementation of Google Cloud Functions for Ingest</li>
              <li>Built a Preact + Express + TypeScript boilerplate demonstrating SSR</li>
              <li>Designed and implemented custom UI components for an open-source React UI library (FRUI)</li>
              <li>Developed a NestJS integration example for Reactus, expanding backend compatibility</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Full-Stack E-Commerce Web Application",
              desc: "Bookstore web app with product, order, and user management. Secure auth, REST APIs, responsive UI.",
              tech: "React, Node.js, Express, MySQL, Tailwind CSS",
            },
            {
              title: "Employee Management System",
              desc: "CRUD system for employees, departments, and projects with JWT auth and React dashboard.",
              tech: "React, Node.js, Express, MySQL, Tailwind CSS",
            },
            {
              title: "Product Management System",
              desc: "CRUD app for products and categories with MySQL backend and React frontend.",
              tech: "React, Node.js, Express, MySQL, Tailwind CSS",
            },
            {
              title: "Skin Disease Image Classification",
              desc: "Deep learning classifier for 10 skin diseases with RetinaNet benchmark accuracy of 83.75%.",
              tech: "Python, TensorFlow, Keras, Scikit-learn",
            },
          ].map((p, i) => (
            <Card key={i}>
              <CardContent>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-gray-700 mb-2">{p.desc}</p>
                <p className="text-sm text-gray-600">{p.tech}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Technical Skills</h2>
        <Card>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Languages</h4>
              <p className="text-gray-700">
                JavaScript, TypeScript, Python, Java, Kotlin, SQL, HTML/CSS
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Databases</h4>
              <p className="text-gray-700">MySQL, Firebase, MongoDB</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Frameworks</h4>
              <p className="text-gray-700">
                React, Node.js, Express.js, NestJS, Bootstrap, Tailwind CSS
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Libraries & Tools</h4>
              <p className="text-gray-700">
                Axios, React Router, JWT, Bcrypt, Material UI, TensorFlow, Keras, Scikit-learn, Git, VS Code, Postman
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
