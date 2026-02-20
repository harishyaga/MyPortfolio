import React from 'react';

function Contact() {
  const contactMethods = [
    { 
      label: "Email", 
      value: "hariprasadshyaga95@gmail.com", 
      icon: "bi-envelope-at", 
      color: "text-danger", 
      bg: "bg-danger-subtle",
      link: "mailto:hariprasadshyaga95@gmail.com"
    },
    { 
      label: "LinkedIn", 
      value: "in/hariprasad-shyaga", 
      icon: "bi-linkedin", 
      color: "text-primary", 
      bg: "bg-primary-subtle",
      link: "https://linkedin.com/in/hariprasad-shyaga"
    },
    { 
      label: "GitHub", 
      value: "github.com/harishyaga", 
      icon: "bi-github", 
      color: "text-dark", 
      bg: "bg-light",
      link: "https://github.com/harishyaga"
    }
  ];

  return (
    <section className="contact-section py-5">
      <div className="container">
        {/* Header - Consistent with About & Projects */}
        <div className="text-center mb-5">
          <h6 className="text-primary fw-bold text-uppercase mb-2">Connect</h6>
          <h2 className="display-5 fw-bold">Let's Work Together</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
            I'm currently looking for new opportunities. Whether you have a 
            question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {contactMethods.map((method, index) => (
            <div className="col-md-4" key={index}>
              <a 
                href={method.link} 
                target="_blank" 
                rel="noreferrer" 
                className="text-decoration-none"
              >
                <div className="p-4 bg-white rounded-4 border shadow-sm text-center contact-card h-100">
                  <div className={`mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle ${method.bg} ${method.color}`} style={{ width: '60px', height: '60px' }}>
                    <i className={`bi ${method.icon} fs-3`}></i>
                  </div>
                  <h6 className="fw-bold text-dark mb-1">{method.label}</h6>
                  <p className="text-secondary small text-truncate px-2">{method.value}</p>
                  <span className="badge rounded-pill bg-light text-primary border px-3 py-2 fw-semibold">
                    Visit <i className="bi bi-box-arrow-up-right ms-1"></i>
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Closing Tagline */}
        <div className="mt-5 pt-4 text-center">
          <p className="text-secondary small">
            Designed & Built by <span className="fw-bold text-dark">Hariprasad Shyaga</span>
          </p>
        </div>
      </div>

      <style>{`
        .contact-card {
          transition: all 0.3s ease;
          border: 1px solid rgba(0,0,0,0.05) !important;
        }
        .contact-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.08) !important;
          border-color: #007bff !important;
        }
      `}</style>
    </section>
  );
}

export default Contact;