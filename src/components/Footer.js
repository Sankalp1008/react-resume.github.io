import React from "react";

const Footer = ({ resumeData }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "fab fa-linkedin",
      url: "https://www.linkedin.com/in/sankalp-chaturvedi-58816a1b3/",
    },
    {
      name: "GitHub",
      icon: "fab fa-github",
      url: "https://github.com/Sankalp1008",
    },
    {
      name: "Twitter",
      icon: "fab fa-twitter",
      url: "https://x.com/Sankalp81938059",
    },
    {
      name: "Email",
      icon: "fas fa-envelope",
      url: "mailto:schaturvedi1008@gmail.com",
    },
  ];

  return (
    <footer className="s-footer">
      <div className="row">
        <div className="column large-12">
          <div className="footer-content">
            {/* Social Links */}
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social__link"
                  aria-label={social.name}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="footer-copyright">
              <p>
                © {currentYear} {resumeData.name || "Sankalp Chaturvedi"}. All
                rights reserved.
              </p>
              <p className="footer-tagline">
                Crafted with <i className="fas fa-heart"></i> and React
              </p>
            </div>

            {/* Go to Top Button */}
            <div className="go-top">
              <a className="smoothscroll" href="#hero" title="Back to Top">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 4l-8 8h5v8h6v-8h5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .s-footer {
          background-color: #0c0c0c;
          color: #6b6b6b;
          padding: 4rem 0 2rem;
          text-align: center;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .footer-social {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .footer-social__link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.05);
          color: #fff;
          font-size: 1.2rem;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-social__link:hover {
          background-color: #f06000;
          border-color: #f06000;
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(240, 96, 0, 0.3);
        }

        .footer-copyright {
          line-height: 1.8;
        }

        .footer-copyright p {
          margin: 0.5rem 0;
          font-size: 0.9rem;
        }

        .footer-tagline {
          color: #9b9b9b;
        }

        .footer-tagline .fa-heart {
          color: #e74c3c;
          animation: heartbeat 1.5s infinite;
        }

        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        .go-top {
          margin-top: 1rem;
        }

        .go-top a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background-color: #f06000;
          color: #fff;
          transition: all 0.3s ease;
        }

        .go-top a:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(240, 96, 0, 0.4);
        }

        .go-top svg {
          fill: currentColor;
        }

        @media screen and (max-width: 768px) {
          .s-footer {
            padding: 3rem 0 1.5rem;
          }

          .footer-social__link {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
