import ProjectCard from "./ProjectCard";

// All project data lives in this one array.
// To add a new project, just add a new object here — no JSX changes needed.
const PROJECTS = [
  {
    name: "AI-Powered Inventory Management System",
    description:
      "A smart inventory system that helps track stock levels and predict reordering needs using the Gemini API.",
    tech: ["React", "Node.js", "MySQL", "Gemini API"],
    githubLink: "https://github.com/SIMI123DOC",
  },
  {
    name: "Student Management System",
    description:
      "A web app for managing student records, attendance, and grades with a simple admin dashboard.",
    tech: ["React", "Node.js", "MySQL"],
    githubLink: "https://github.com/SIMI123DOC",
  },
  {
    name: "Recipe Dashboard",
    description:
      "A recipe discovery app where users can search, save, and organize their favorite recipes.",
    tech: ["React", "JavaScript", "MongoDB"],
    githubLink: "https://github.com/SIMI123DOC",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          // Spreading the project object passes each field as a prop
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
