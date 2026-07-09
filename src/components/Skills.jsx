// Skills data - add or remove a skill here and the UI updates automatically
const SKILLS = ["Java", "JavaScript", "React", "HTML", "CSS", "MySQL", "Git/GitHub"];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">My Skills</h2>

      <div className="skills-grid">
        {SKILLS.map((skill) => (
          <div className="skill-card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
