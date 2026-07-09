import profileImg from "../assets/profile.jpg";

// Social links as data - makes it easy to add/remove a link later
const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/SIMI123DOC" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/simijersalin04/" },
  { name: "Email", url: "sunithajosephine37@gmail.com" },
];

function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-content">
        <p className="greeting">Hi, I'm</p>
        <h1 className="name">Simi</h1>
        <h2 className="title">Fullstack Developer</h2>
        <p className="intro">
          A passionate fullstack developer who loves creating responsive and
          dynamic websites that make an impact.
        </p>

        <div className="home-buttons">
          <a href="/resume.pdf" download className="btn btn-primary">
            Download Resume
          </a>
          <a href="#contact" className="btn btn-secondary">
            Hire Me
          </a>
        </div>

        {/* Social links rendered dynamically from the array above */}
        <ul className="social-links">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.name}>
              <a href={link.url} target="_blank" rel="noreferrer">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="home-image">
        <img src={profileImg} alt="Simi" />
      </div>
    </section>
  );
}

export default Home;
