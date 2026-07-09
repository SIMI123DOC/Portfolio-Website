// A reusable card that displays one project's details.
// Receives all project data as props from Projects.jsx.
function ProjectCard({ name, description, tech, githubLink }) {
  return (
    <div className="project-card">
      <h3>{name}</h3>
      <p>{description}</p>

      <ul className="tech-list">
        {tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <a href={githubLink} target="_blank" rel="noreferrer" className="btn btn-secondary">
        View on GitHub
      </a>
    </div>
  );
}

export default ProjectCard;
