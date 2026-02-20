import React from 'react';

function Projects() {
  const projectList = [
    {
      title: "Easy Buy",
      type: "E-Commerce Ecosystem",
      description: "A comprehensive MERN application featuring secure JWT authentication, real-time inventory updates, and integrated Stripe payments.",
      tech: [
        { name: "Angular", color: "text-success", bg: "bg-success-subtle" },
        { name: "Express.js", color: "text-primary", bg: "bg-primary-subtle" },
        { name: "Node.js", color: "text-success", bg: "bg-success-subtle" },
        { name: "MongoDB", color: "text-primary", bg: "bg-primary-subtle" },
      ],
      link: "https://github.com/harishyaga/Easy-Buy/tree/master"
    },
    {
      title: "HealNav",
      type: "Healthcare AI",
      description: "An intelligent triage system built with Python and Flask that uses predictive modeling to classify patient priority levels.",
      tech: [
        { name: "Python", color: "text-success", bg: "bg-success-subtle" },
        { name: "Flask", color: "text-primary", bg: "bg-primary-subtle" },
        { name: "Machine Learning", color: "text-success", bg: "bg-success-subtle" },
        { name: "Streamlit", color: "text-primary", bg: "bg-primary-subtle" }
      ],
      link: "https://github.com/harishyaga/HealNav"
    }
  ];

  return (
    <section className="projects-section py-5 bg-white">
      <div className="container">
        {/* Section Header */}
        <div className="mb-5">
          <h6 className="text-primary fw-bold text-uppercase mb-2">My Work</h6>
          <h2 className="display-5 fw-bold">Selected Projects</h2>
        </div>

        <div className="row g-5">
          {projectList.map((project, index) => (
            <React.Fragment key={index}>
              {/* Left Side: Project Info */}
              <div className="col-lg-5 d-flex flex-column justify-content-center">
                <span className="text-muted fw-semibold small mb-2">{project.type}</span>
                <h3 className="fw-bold mb-3">{project.title}</h3>
                <p className="text-secondary leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-3">
                  <a href={project.link} className="btn btn-link text-primary fw-bold p-0 text-decoration-none">
                    Github <i className="bi bi-arrow-right ms-2"></i>
                  </a>
                </div>
              </div>

              {/* Right Side: Project Tech Stack (The "Card") */}
              <div className="col-lg-7">
                <div className="p-4 bg-light rounded-4 border border-opacity-10 shadow-sm">
                  <h6 className="fw-bold mb-3 text-dark">Built With:</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {project.tech.map((t, i) => (
                      <span 
                        key={i} 
                        className={`px-3 py-2 rounded-pill fw-semibold ${t.bg} ${t.color}`}
                        style={{ fontSize: '0.85rem' }}
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Divider for multiple projects except the last one */}
              {index !== projectList.length - 1 && <div className="col-12"><hr className="opacity-5 my-4" /></div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;