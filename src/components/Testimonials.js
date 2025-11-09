import React, { useState } from "react";

const Testimonials = () => {
  const [testimonials] = useState([
    {
      id: 1,
      name: "Divyanshu Chaturvedi",
      position: "CEO, EYT Eesti OÜ",
      text: "Sankalp is an exceptional frontend developer who consistently delivers high-quality work. His expertise in React and attention to detail have been instrumental in building our e-commerce platform.",
    },
    {
      id: 2,
      name: "Teja Dadi",
      position: "Project Manager, JustMyRoots / CEO - Alert 24 ",
      text: "Working with Sankalp was a pleasure. He's proactive, communicative, and always goes the extra mile to ensure projects are delivered on time with excellent results.",
    },
    {
      id: 3,
      name: "Yashraj",
      position: "Founder, Proveway",
      text: "Sankalp's technical skills and problem-solving abilities are outstanding. He quickly adapted to our tech stack and made significant contributions to our web application.",
    },
  ]);

  return (
    <section
      id="testimonials"
      className="s-testimonials target-section section-reveal"
    >
      <div className="row s-testimonials__header">
        <div className="column large-12">
          <h3 className="animate-on-scroll fade-in-up">What People Say</h3>
          <p className="testimonials-subtitle">
            Feedback from colleagues and clients I've worked with
          </p>
        </div>
      </div>

      <div className="row">
        <div className="column large-12">
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="testimonial-card animate-on-scroll fade-in-up hover-lift"
              >
                <div className="testimonial-quote">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-info">
                    <h5 className="testimonial-name">{testimonial.name}</h5>
                    <p className="testimonial-position">
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .s-testimonials {
          background: linear-gradient(135deg, #f8f9fa, #ffffff);
          padding: 8rem 0;
        }

        .s-testimonials__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .s-testimonials__header h3 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .testimonials-subtitle {
          color: #6b6b6b;
          font-size: 1.8rem;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .testimonial-card {
          background: #fff;
          padding: 2.5rem;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.4s ease;
          position: relative;
          border: 2px solid transparent;
        }

        .testimonial-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(240, 96, 0, 0.15);
          border-color: #f06000;
        }

        .testimonial-quote {
          margin-bottom: 1.5rem;
        }

        .testimonial-quote i {
          font-size: 2.5rem;
          color: #f06000;
          opacity: 0.3;
        }

        .testimonial-text {
          font-size: 1rem;
          line-height: 1.8;
          color: #4a4a4a;
          margin-bottom: 2rem;
          font-style: italic;
        }

        .testimonial-author {
          padding-top: 1.5rem;
          border-top: 1px solid #e8e8e8;
        }

        .testimonial-info {
          text-align: left;
        }

        .testimonial-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: #151515;
          margin-bottom: 0.3rem;
        }

        .testimonial-position {
          font-size: 0.9rem;
          color: #6b6b6b;
          margin: 0;
        }

        @media screen and (max-width: 768px) {
          .s-testimonials {
            padding: 5rem 0;
          }

          .s-testimonials__header h3 {
            font-size: 2rem;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 0 1rem;
          }

          .testimonial-card {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
