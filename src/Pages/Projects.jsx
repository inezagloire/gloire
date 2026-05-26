function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "My personal React portfolio website.",
    },
    {
      title: "Todo App",
      desc: "Simple todo application using React.",
    },
    {
      title: "Weather App",
      desc: "Weather application using API.",
    },
  ];

  return (
    <section className="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;