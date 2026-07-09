function About() {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>

      <div className="about-content">
        <p>
          I'm a fullstack developer who enjoys building modern web
          applications and solving real problems with code. I'm always
          eager to learn new technologies and improve my skills.
        </p>

        <div className="about-details">
          <div className="about-card">
            <h3>🎓 Education</h3>
            <p>B.Tech in Computer Science</p>
            <p>RMD Engineering College — Final Year</p>
          </div>

          <div className="about-card">
            <h3>🎯 Career Objective</h3>
            <p>
              To grow as a fullstack developer and build software that
              creates real value for the people who use it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
