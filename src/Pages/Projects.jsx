function Projects() {
  const projects = [
    {
      title: "Attendance System",
      desc: "Full-stack system for managing student attendance.",
    },
    {
      title: "Portfolio Website",
      desc: "Responsive personal portfolio built with React.",
    },
    {
      title: "Weather App",
      desc: "API-based weather forecasting application.",
    },
  ];

  return (
    <section className="projects" id="projects">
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