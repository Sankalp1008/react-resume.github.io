import React, { useState, useEffect } from "react";

const About = ({ resumeData }) => {
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    awards: 0,
  });

  useEffect(() => {
    const targets = {
      experience: 5,
      projects: 10,
      clients: 10,
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const interval = duration / steps;

    const increments = {
      experience: targets.experience / steps,
      projects: targets.projects / steps,
      clients: targets.clients / steps,
      awards: targets.awards / steps,
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setCounters({
          experience: Math.min(
            Math.round(increments.experience * currentStep),
            targets.experience
          ),
          projects: Math.min(
            Math.round(increments.projects * currentStep),
            targets.projects
          ),
          clients: Math.min(
            Math.round(increments.clients * currentStep),
            targets.clients
          ),
          awards: Math.min(
            Math.round(increments.awards * currentStep),
            targets.awards
          ),
        });
        currentStep++;
      } else {
        clearInterval(timer);
        setCounters(targets);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="s-about target-section">
      <div className="row">
        <div className="column large-3 tab-12">
          <div className="about-pic-wrapper">
            <img
              className="s-about__pic"
              src="images/avatars/user-07.jpg"
              alt="profile"
            />
            <div className="pic-overlay"></div>
          </div>
        </div>
        <div className="column large-7 tab-10 s-about__content">
          <h3>About Me</h3>

          <p className="ab">
            I’m a Frontend Developer with 5 years of experience building
            responsive, performant, and scalable web applications using React,
            JavaScript, and modern frameworks.
          </p>
          <p className="ab">
            My work focuses on creating intuitive user interfaces that deliver
            great user experiences while maintaining clean, maintainable
            codebases. I enjoy working in startup environments, mentoring junior
            developers, and driving product quality through code reviews and
            testing standards.
          </p>
          <p className="ab">
            Recently, I contributed to improving the Pumper Bundle Quantity
            Break app at Proveway, where several features I developed helped
            increase both the app rating and paid customer base.
          </p>
          <p className="ab">
            I’m passionate about problem-solving, performance optimization, and
            continuously learning the latest in frontend development to build
            products that users love.
          </p>

          {/* Statistics Section */}
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">{counters.experience}+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counters.projects}+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{counters.clients}+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>

          <hr />
          <div className="row s-about__content-bottom">
            <div className="column w-1000-stack">
              <h3>Contact Details</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-user"></i>
                  <span>{resumeData.name || "Sankalp Chaturvedi"}</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <a href="tel:+919897144704">+91-9897144704</a>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <a href="mailto:schaturvedi1008@gmail.com">
                    schaturvedi1008@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="column w-1000-stack">
              <a href="#contact" className="btn btn--primary smoothscroll">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  style={{ fill: "currentColor", marginRight: "8px" }}
                >
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-pic-wrapper {
          position: relative;
          display: inline-block;
        }

        .about-pic-wrapper::before {
          content: "";
          position: absolute;
          top: -10px;
          left: -10px;
          right: 10px;
          bottom: 10px;
          border: 3px solid #f06000;
          border-radius: 8px;
          z-index: -1;
        }

        .s-about__pic {
          border-radius: 8px;
          transition: transform 0.3s ease;
        }

        .s-about__pic:hover {
          transform: scale(1.02);
        }

        .lead-text {
          font-size: 1.3rem;
          color: #f06000;
          font-weight: 500;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .ab {
          margin-bottom: 1.5rem;
          line-height: 1.8;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin: 3rem 0;
          padding: 2rem 0;
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          background: linear-gradient(135deg, #f8f8f8, #fff);
          border-radius: 10px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .stat-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 20px rgba(240, 96, 0, 0.15);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: #f06000;
          margin-bottom: 0.5rem;
          font-family: var(--font-1);
        }

        .stat-label {
          font-size: 0.9rem;
          color: #6b6b6b;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 1.4rem;
        }

        .contact-item i {
          color: #f06000;
          width: 20px;
        }

        .contact-item a {
          color: inherit;
          transition: color 0.3s ease;
        }

        .contact-item a:hover {
          color: #f06000;
        }

        .btn--primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f06000, #e05500);
          color: #fff;
          padding: 1rem 2rem;
          border-radius: 30px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(240, 96, 0, 0.3);
        }

        .btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(240, 96, 0, 0.4);
        }

        /* ========== RESPONSIVE STYLES ========== */
        @media screen and (max-width: 1200px) {
          .about-stats {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media screen and (max-width: 900px) {
          .about-pic-wrapper {
            margin: 0 auto 2rem;
            max-width: 300px;
          }

          .about-pic-wrapper::before {
            top: -8px;
            left: -8px;
            right: 8px;
            bottom: 8px;
            border-width: 2px;
          }

          .s-about__content {
            text-align: center;
          }

          .about-stats {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            margin: 2.5rem 0;
          }

          .stat-item {
            padding: 1.2rem;
          }

          .stat-number {
            font-size: 2.2rem;
          }

          .stat-label {
            font-size: 0.85rem;
          }

          .s-about__content-bottom {
            text-align: center;
          }

          .contact-info {
            align-items: center;
          }

          .btn--primary {
            width: 100%;
            max-width: 300px;
            margin: 1.5rem auto 0;
          }
        }

        @media screen and (max-width: 768px) {
          .about-pic-wrapper {
            max-width: 250px;
            margin-bottom: 1.5rem;
          }

          .about-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
            margin: 2rem 0;
            padding: 1.5rem 0;
          }

          .stat-item {
            padding: 1rem 0.8rem;
          }

          .stat-number {
            font-size: 2rem;
          }

          .stat-label {
            font-size: 0.75rem;
          }

          .lead-text {
            font-size: 1.1rem;
          }

          .ab {
            font-size: 0.95rem;
            margin-bottom: 1.2rem;
          }

          .contact-item {
            font-size: 1rem;
            justify-content: center;
          }

          .contact-item i {
            width: 18px;
          }

          h3 {
            font-size: 2rem !important;
          }
        }

        @media screen and (max-width: 600px) {
          .about-pic-wrapper {
            max-width: 200px;
          }

          .about-pic-wrapper::before {
            top: -6px;
            left: -6px;
            right: 6px;
            bottom: 6px;
          }

          .about-stats {
            grid-template-columns: 1fr 1fr;
            gap: 0.8rem;
            margin: 1.5rem 0;
          }

          .stat-item {
            padding: 1rem 0.5rem;
          }

          .stat-number {
            font-size: 1.8rem;
          }

          .stat-label {
            font-size: 0.7rem;
            letter-spacing: 0.5px;
          }

          .ab {
            font-size: 0.9rem;
            text-align: left;
          }

          .contact-item {
            font-size: 0.95rem;
            gap: 0.8rem;
          }

          .btn--primary {
            padding: 0.9rem 1.5rem;
            font-size: 0.9rem;
          }

          h3 {
            font-size: 1.8rem !important;
            margin-bottom: 1rem !important;
          }
        }

        @media screen and (max-width: 480px) {
          .about-pic-wrapper {
            max-width: 180px;
          }

          .about-stats {
            grid-template-columns: 1fr;
            gap: 0.8rem;
          }

          .stat-item {
            padding: 1.2rem 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            text-align: left;
          }

          .stat-number {
            font-size: 2rem;
            margin-bottom: 0;
            margin-right: 1rem;
          }

          .stat-label {
            font-size: 0.75rem;
            text-align: right;
          }

          .ab {
            font-size: 0.88rem;
          }

          .contact-item {
            font-size: 0.9rem;
          }

          h3 {
            font-size: 1.6rem !important;
          }
        }

        /* Dark Mode Responsive Adjustments */
        @media screen and (max-width: 768px) {
          body.dark-mode .stat-item {
            background: linear-gradient(135deg, #1a1a1a, #222);
          }

          body.dark-mode .about-pic-wrapper::before {
            border-color: #f06000;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
