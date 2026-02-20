import React from 'react';

function About() {
  const technologies = [
    { name: "Angular", color: "text-success", bg: "bg-success-subtle" },
    { name: "MongoDB", color: "text-success", bg: "bg-success-subtle" },
    { name: "Express.js", color: "text-dark", bg: "bg-light" },
    { name: "React.js", color: "text-primary", bg: "bg-primary-subtle" },
    { name: "Node.js", color: "text-success", bg: "bg-success-subtle" },
    { name: "JavaScript (ES6+)", color: "text-warning", bg: "bg-warning-subtle" },
    { name: "REST APIs", color: "text-danger", bg: "bg-danger-subtle" },
    { name: "Git & GitHub", color: "text-dark", bg: "bg-secondary-subtle" },
    { name: "Bootstrap / Tailwind", color: "text-info", bg: "bg-info-subtle" }
  ];

  return (
    <section className="about-section py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          
          {/* Left Side: Text Content */}
          <div className="col-lg-6">
            <h6 className="text-primary fw-bold text-uppercase mb-2">Get to know me</h6>
            <h2 className="display-5 fw-bold mb-4">MERN Stack Developer</h2>
            <p className="lead text-muted mb-4">
              I specialize in building full-stack applications that are as 
              functional as they are beautiful. I love the challenge of 
              turning a complex idea into a seamless user experience.
            </p>
            <p className="text-secondary">
              Based in the modern web ecosystem, I focus on writing clean, 
              maintainable code and staying at the forefront of JavaScript 
              innovation.
            </p>
          </div>

          {/* Right Side: Tech Stack Grid */}
          <div className="col-lg-6">
            <div className="p-4 bg-white rounded-4 shadow-sm border">
              <h5 className="fw-bold mb-4">Core Technologies</h5>
              <div className="d-flex flex-wrap gap-2">
                {technologies.map((tech, index) => (
                  <span 
                    key={index} 
                    className={`px-3 py-2 rounded-pill fw-semibold ${tech.bg} ${tech.color}`}
                    style={{ fontSize: '0.9rem', border: '1px solid rgba(0,0,0,0.05)' }}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
              
              <div className="mt-5 p-3 rounded-3 bg-light border-start border-primary border-4">
                <small className="text-muted d-block">Currently exploring:</small>
                <span className="fw-bold text-dark">React.js & AWS</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;