import React, { useState } from "react";

const Portfolio = () => {
  const [projects] = useState([
    {
      id: 1,
      title: "JustMyRoots",
      description:
        "India's first intercity food delivery platform connecting customers with authentic regional cuisine.",
      image: "images/portfolio/956x538-logo.png",
      link: "https://justmyroots.com/",
      technologies: ["React", "Redux-Saga", "Material-UI", "Node.js"],
      type: "E-commerce",
    },
    {
      id: 2,
      title: "Pumper Bundles",
      description:
        "Shopify app for quantity breaks and product bundles with advanced discount strategies.",
      image: "images/portfolio/Pumper.png",
      link: "https://apps.shopify.com/pumper-quantity-breaks-product-bundles-discounts",
      technologies: ["React", "Shopify API", "Node.js", "MongoDB"],
      type: "SaaS",
    },
    {
      id: 3,
      title: "Charity-Moments NYC",
      description:
        "Non-profit platform connecting volunteers with charity events across New York.",
      image: "images/portfolio/droplet.jpg",
      link: "#modal-01",
      technologies: ["React", "Firebase", "Bootstrap", "APIs"],
      type: "Social Impact",
    },
    {
      id: 4,
      title: "International School of Tallinn",
      description:
        "Modern educational institution website with student portal and parent communication system.",
      image: "images/portfolio/lamp.jpg",
      link: "https://ist.ee/",
      technologies: ["React", "TypeScript", "Sass", "Wordpress"],
      type: "Education",
    },
    {
      id: 5,
      title: "La-Betna App",
      description:
        "Mobile-first application for community engagement and local event discovery.",
      image: "images/portfolio/fuji.jpg",
      link: "#modal-02",
      technologies: ["React Native", "Redux", "GraphQL", "AWS"],
      type: "Mobile App",
    },
  ]);

  return (
    <section
      id="portfolio"
      className="s-portfolio target-section section-reveal"
    >
      <div className="row s-portfolio__header">
        <div className="column large-12">
          <h3 className="animate-on-scroll fade-in-up">
            Professional Projects
          </h3>
          <p className="portfolio-subtitle">
            A showcase of my recent work and contributions
          </p>
        </div>
      </div>

      <div className="row collapse block-large-1-3 block-medium-1-2 block-tab-1-2 block-500-stack folio-list">
        {projects.map((project) => (
          <div key={project.id} className="column folio-item">
            <div className="folio-item__card animate-on-scroll fade-in-up hover-lift">
              <a
                href={project.link}
                className="folio-item__thumb"
                target={project.link.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="folio-item__image"
                />
                <div className="folio-item__overlay">
                  <span className="folio-item__type">{project.type}</span>
                  <span className="folio-item__view">View Project →</span>
                </div>
              </a>

              <div className="folio-item__content">
                <h4 className="folio-item__title">{project.title}</h4>
                <p className="folio-item__description">{project.description}</p>

                <div className="folio-item__tech-stack">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .portfolio-subtitle {
          text-align: center;
          color: #6b6b6b;
          font-size: 1.2rem;
          margin-top: 1rem;
        }

        .folio-list {
          padding: 3rem 2rem !important;
        }

        .folio-item {
          margin-bottom: 3rem !important;
        }

        .folio-item__card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
          animation: fadeInUp 0.6s ease-out;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .folio-item__card:hover {
          transform: translateY(-12px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .folio-item__thumb {
          position: relative;
          display: block;
          overflow: hidden;
          height: 280px;
          background: #f5f5f5;
        }

        .folio-item__image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          transition: transform 0.6s ease;
          padding: 1rem;
        }

        .folio-item__thumb:hover .folio-item__image {
          transform: scale(1.08);
        }

        .folio-item__overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(240, 96, 0, 0.9),
            rgba(17, 171, 176, 0.9)
          );
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .folio-item__thumb:hover .folio-item__overlay {
          opacity: 1;
        }

        .folio-item__type {
          color: #fff;
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .folio-item__view {
          color: #fff;
          font-size: 1.2rem;
          font-weight: 600;
          border: 2px solid #fff;
          padding: 0.8rem 2rem;
          border-radius: 30px;
          transition: all 0.3s ease;
        }

        .folio-item__thumb:hover .folio-item__view {
          background: #fff;
          color: #f06000;
        }

        .folio-item__content {
          padding: 1.5rem;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .folio-item__title {
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 0.8rem;
          color: #151515;
        }

        .folio-item__description {
          color: #6b6b6b;
          line-height: 1.6;
          margin-bottom: 1.2rem;
          font-size: 1.45rem;
          flex-grow: 1;
        }

        .folio-item__tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: auto;
        }

        .tech-badge {
          display: inline-block;
          padding: 0.4rem 0.9rem;
          background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
          color: #2b2b2b;
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
        }

        .tech-badge:hover {
          background: linear-gradient(135deg, #f06000, #e05500);
          color: #fff;
          transform: translateY(-2px);
        }

        @media screen and (max-width: 768px) {
          .folio-list {
            padding: 2rem 1rem !important;
          }

          .folio-item {
            margin-bottom: 2rem !important;
          }

          .folio-item__thumb {
            height: 220px;
          }

          .folio-item__title {
            font-size: 1.2rem;
          }

          .folio-item__description {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Portfolio;
