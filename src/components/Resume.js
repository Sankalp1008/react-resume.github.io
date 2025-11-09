import React, { useState, useEffect } from "react";

const Resume = () => {
  const [skills] = useState([
    { name: "HTML", level: 90 },
    { name: "CSS", level: 90 },
    { name: "Material UI", level: 90 },
    { name: "Javascript", level: 85 },
    { name: "React", level: 85 },
    { name: "Redux-Saga", level: 75 },
    { name: "SQL", level: 70 },
    { name: "C++", level: 70 },
    { name: "Tailwind CSS", level: 90 },
    { name: "TypeScript", level: 75 },
    { name: "MongoDB", level: 70 },
    { name: "Jest", level: 70 },
    { name: "GraphQl", level: 60 },
    { name: "Svelte", level: 60 },
  ]);

  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const skillsSection = document.querySelector(".skills-section");
      if (skillsSection) {
        const rect = skillsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        if (isVisible && !animateSkills) {
          setAnimateSkills(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, [animateSkills]);

  return (
    <div>
      <section id="resume" className="s-resume target-section">
        {/* Work Experience Section */}
        <div className="row s-resume__section">
          <div className="column large-3 tab-12">
            <h3 className="section-header-allcaps">Career</h3>
          </div>
          <div className="column large-9 tab-12">
            {/* Proveway */}
            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">Proveway</h4>
                <p className="resume-block__subtitle">
                  Bundle offers and Quantity breaks for Shopify stores
                </p>
                <p className="resume-block__header-meta">
                  <span>Senior Frontend Developer</span>
                  <span className="resume-block__header-date">
                    Feb 2025 - Present
                  </span>
                </p>
              </div>
              <div className="exp">
                <ul className="experience-list">
                  <li>
                    Developed multiple high-impact features for the Pumper
                    Bundle Quantity Break app, leading to increased app ratings
                    and paid customer conversions
                  </li>
                  <li>
                    Mentored junior frontend developers and introduced safe
                    coding standards using unit testing and code reviews
                  </li>
                  <li>
                    Refactored existing UI components to improve performance and
                    maintainability
                  </li>
                  <li>
                    Suggested and implemented architectural improvements in the
                    latest app version to enhance scalability and user
                    experience
                  </li>
                </ul>
              </div>
            </div>

            {/* JustMyRoots */}
            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">JustMyRoots</h4>
                <p className="resume-block__subtitle">
                  India's first intercity food delivery company
                </p>
                <p className="resume-block__header-meta">
                  <span>Frontend Developer</span>
                  <span className="resume-block__header-date">
                    May 2022 - Feb 2025
                  </span>
                </p>
              </div>
              <div className="exp">
                <ul className="experience-list">
                  <li>
                    Led new production features, maintenance, bug fixes, and
                    deployment operations
                  </li>
                  <li>
                    Built complex systems including Order Tracking Management,
                    Voucher Management, User Cart, Authentication, and Payment
                    Gateway Integration
                  </li>
                  <li>
                    Developed feature-rich eCommerce platform{" "}
                    <strong>JustMyRoots-Hot</strong> using React.js and
                    Redux-Saga
                  </li>
                  <li>
                    Implemented user authentication, product catalog, shopping
                    cart functionality, and secure payment gateways
                  </li>
                  <li>
                    Utilized Material-UI and Ant Design components for
                    consistent and responsive user interfaces
                  </li>
                  <li>
                    Managed component routing with React-Router and source code
                    management with GitHub
                  </li>
                </ul>
              </div>
            </div>

            {/* Radiansys Inc */}
            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">Radiansys Inc.</h4>
                <p className="resume-block__subtitle">
                  IT Solutions & Services
                </p>
                <p className="resume-block__header-meta">
                  <span>Frontend Developer</span>
                  <span className="resume-block__header-date">
                    June 2021 - May 2022
                  </span>
                </p>
              </div>
              <div className="exp">
                <ul className="experience-list">
                  <li>
                    Handled multiple client projects using JavaScript frameworks
                    including React, Angular, and Laravel
                  </li>
                  <li>
                    Developed efficient and responsive user interfaces with
                    Material UI, Bootstrap, Sass, and Tailwind CSS
                  </li>
                  <li>
                    Implemented data fetching and state management using AJAX,
                    Redux, and Redux-Saga
                  </li>
                  <li>
                    Collaborated with cross-functional teams to deliver
                    high-quality web applications
                  </li>
                </ul>
              </div>
            </div>

            {/* EYT Eesti OÜ */}
            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">EYT Eesti OÜ</h4>
                <p className="resume-block__subtitle">
                  Software Development Company
                </p>
                <p className="resume-block__header-meta">
                  <span>Jr. Frontend Developer (Internship)</span>
                  <span className="resume-block__header-date">
                    August 2019 - May 2021
                  </span>
                </p>
              </div>
              <div className="exp">
                <ul className="experience-list">
                  <li>
                    Learned and worked with React and Angular frameworks to
                    develop web and native applications
                  </li>
                  <li>
                    Performed QA testing on various projects, maintaining
                    compatibility between backend and frontend systems
                  </li>
                  <li>
                    Established compatibility with third-party software products
                    through integration programs
                  </li>
                  <li>
                    Implemented websites, mobile applications, and landing pages
                    from concept through deployment
                  </li>
                  <li>
                    Coordinated with system partners to finalize designs and
                    confirm requirements
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* End Work Experience Section */}
        <div className="row s-resume__section">
          <div className="column large-3 tab-12">
            <h3 className="section-header-allcaps">Education</h3>
          </div>
          <div className="column large-9 tab-12">
            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">
                  Dehradun Institute of Technology, Dehradun
                </h4>
                <p className="resume-block__header-meta">
                  <span>Bachelor's in Computer Science</span>
                  <span className="resume-block__header-date">
                    August 2016 - June 2020
                  </span>
                </p>
              </div>
            </div>
            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">K.D.B Public School, Ghaziabad</h4>
                <p className="resume-block__header-meta">
                  <span> Higher Secondary School Education</span>
                  <span className="resume-block__header-date">
                    August 2014 - May 2016
                  </span>
                </p>
              </div>
            </div>

            <div className="resume-block">
              <div className="resume-block__header">
                <h4 className="h3">City Montessori School, Lucknow</h4>
                <p className="resume-block__header-meta">
                  <span>Secondary School Education</span>
                  <span className="resume-block__header-date">
                    Year 2001 - 2014
                  </span>
                </p>
              </div>
            </div>
            {/* end resume-block */}
          </div>
        </div>{" "}
        {/* s-resume__section */}
        <div className="row s-resume__section skills-section">
          <div className="column large-3 tab-12">
            <h3 className="section-header-allcaps">Skills</h3>
          </div>
          <div className="column large-9 tab-12">
            <div className="resume-block">
              <div className="skills-grid">
                {skills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <strong className="skill-name">{skill.name}</strong>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-container">
                      <div
                        className={`skill-bar ${
                          animateSkills ? "animate" : ""
                        }`}
                        style={{
                          "--skill-level": `${skill.level}%`,
                          animationDelay: `${index * 0.1}s`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <style>{`
          /* Experience Section Styles */
          .resume-block {
            margin-bottom: 3.5rem;
            padding-bottom: 2rem;
            border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          }

          .resume-block:last-child {
            border-bottom: none;
          }

          .resume-block__subtitle {
            color: #6c757d;
            font-size: 0.95rem;
            font-style: italic;
            margin-top: 0.3rem;
            margin-bottom: 0.8rem;
          }

          .experience-list {
            list-style: none;
            padding: 0;
            margin: 0;
            margin-top: 1.2rem;
          }

          .experience-list li {
            position: relative;
            padding-left: 2rem;
            margin-bottom: 1rem;
            line-height: 1.7;
            font-size: 1.5rem;
            font-weight: 500;
            color: #4a4a4a;
          }

          .experience-list li::before {
            content: "▹";
            position: absolute;
            left: 0;
            color: #f06000;
            font-size: 1.3rem;
            font-weight: bold;
            line-height: 1.4;
          }

          .experience-list li strong {
            color: #151515;
            font-weight: 700;
          }

          /* Dark mode support for experience section */
          body.dark-mode .resume-block {
            border-bottom-color: rgba(255, 255, 255, 0.1);
          }

          body.dark-mode .resume-block__subtitle {
            color: #a0a0a0;
          }

          body.dark-mode .experience-list li {
            color: #d0d0d0;
          }

          body.dark-mode .experience-list li strong {
            color: #ffffff;
          }

          /* Skills Section Styles */
          .skills-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
            margin-top: 2rem;
          }

          .skill-item {
            margin-bottom: 1rem;
          }

          .skill-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.8rem;
          }

          .skill-name {
            font-size: 1.15rem;
            font-weight: 600;
            color: #151515;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          .skill-percentage {
            font-size: 1.1rem;
            font-weight: 700;
            color: #f06000;
          }

          .skill-bar-container {
            width: 100%;
            height: 12px;
            background: #f0f0f0;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
          }

          .skill-bar {
            height: 100%;
            width: 0;
            background: linear-gradient(90deg, #f06000, #11abb0);
            border-radius: 20px;
            position: relative;
            transition: width 1.5s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .skill-bar.animate {
            width: var(--skill-level);
          }

          .skill-bar::after {
            content: "";
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.3) 50%,
              rgba(255, 255, 255, 0) 100%
            );
            animation: shimmer 2s infinite;
          }

          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }

          @media screen and (max-width: 768px) {
            .skills-grid {
              grid-template-columns: 1fr;
              gap: 1.5rem;
            }

            .experience-list li {
              padding-left: 1.5rem;
              font-size: 1rem;
              font-weight: 500;
            }
          }
        `}</style>
      </section>{" "}
      {/* end s-resume */}
    </div>
  );
};

export default Resume;
