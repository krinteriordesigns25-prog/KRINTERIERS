import React, { useEffect } from "react";
import "./AboutUs.css";

const content = {
  founder: "Kirubanantham",
  cofounder: "Balaji",
  role: "Founder | KR Interior and Designs",
  cofounderrole: "Co-Founder | KR Interior and Designs",
  story:
    "At KR Interior Designs, we believe every space has a story waiting to unfold. Our approach combines thoughtful planning, timeless aesthetics, and functional design to create interiors that feel personal and meaningful.",
  vision:
    "To shape beautiful, timeless environments that inspire meaningful living, embrace individuality, and bring lasting comfort to every space.",
  mission:
    "To transform ideas into exceptional interiors through thoughtful planning, creative design, and attention to every detail, making each space uniquely yours.",
  videoId: "YOUR_YOUTUBE_VIDEO_ID",
};

export default function AboutUs({ onContactClick }) {
  useEffect(() => {
    const elements = document.querySelectorAll(".about-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="kr-about">
      {/* Hero */}
      <section className="about-hero">
        <div className="hero-overlay" />
        <div className="hero-content about-reveal">
          <span className="eyebrow">THE BEAUTY OF INSPIRED SPACES</span>
          <h1>
            Designed with elegance.
            <br />
            <em>Crafted with purpose.</em>
          </h1>
          <p>
            We transform spaces into timeless interiors that blend personal
            style, thoughtful details, and everyday comfort.
          </p>
          <a className="about-button" onClick={() => onContactClick()}>
            Discover Our Story <span>↗</span>
          </a>
        </div>
        <span className="hero-index">KR INTERIOR DESIGNS · ABOUT US</span>
      </section>

      {/* Our Story */}
      {/* <section id="our-story" className="about-section story-section">
        <div className="about-image story-image about-reveal">
          <img
            src="/images/our-story.jpg"
            alt="Warm contemporary interior designed by KR"
            loading="lazy"
          />
          <span className="image-caption">Spaces made personal.</span>
        </div>

        <div className="about-copy about-reveal">
          <span className="eyebrow">01 — OUR STORY</span>
          <h2>
            More than spaces.
            <br />
            <em>A feeling of home.</em>
          </h2>
          <p>{content.story}</p>
          <p>
            From the first idea to the final detail, we focus on creating
            environments where aesthetics and everyday functionality come
            together naturally.
          </p>
          <div className="signature">KR Interior Designs</div>
        </div>
      </section> */}

      {/* Vision & Mission */}
      <section className="values-section">
        <div className="values-heading about-reveal">
          <span className="eyebrow">01 — WHAT GUIDES US</span>
          <h2>Rooted in purpose.</h2>
          <p>Every detail begins with a meaningful intention.</p>
        </div>

        <div className="values-grid">
          <article className="value-card about-reveal">
            <span className="value-number">01</span>

            <h3>
              {" "}
              <span className="value-symbol">✳</span> Our Vision
            </h3>
            <p>{content.vision}</p>
          </article>

          <article className="value-card value-card-dark about-reveal">
            <span className="value-number">02</span>

            <h3>
              <span className="value-symbol">✳</span> Our Mission
            </h3>
            <p>{content.mission}</p>
          </article>
        </div>
      </section>

      {/* Founder */}
      <section className="about-section founder-section">
        <div className="founder-image about-reveal">
          <img
            src="https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/Kirubanantham.png"
            alt="Founder of KR Interior Designs"
            loading="lazy"
          />
        </div>

        <div className="about-copy founder-copy about-reveal">
          <span className="eyebrow">02 — THE PERSON BEHIND THE VISION</span>
          <h2>
            Meet the mind
            <br />
            <em>behind the spaces.</em>
          </h2>
          <h3>{content.founder}</h3>
          <span className="founder-role">{content.role}</span>
          <p>
            With over 11 years of experience in interior production and factory
            management, Kirubanantham brings strong technical expertise and
            practical industry knowledge to KR Interior and Designs.
          </p>
          <p>
            His experience spans factory operations, material processing,
            production planning, and on-site execution. With a deep
            understanding of how interior designs translate into finished
            spaces, he focuses on maintaining quality, precision, and efficiency
            at every stage of a project.
          </p>
        </div>
      </section>

      {/*CO Founder */}
      <section className="about-section founder-section">
        <div className="about-copy founder-copy about-reveal">
          <span className="eyebrow">03 — THE PERSON BEHIND THE VISION</span>
          <h2>
            Meet the mind
            <br />
            <em>behind the spaces.</em>
          </h2>
          <h3>{content.cofounder}</h3>
          <span className="founder-role">{content.cofounderrole}</span>
          <p>
            With 5 years of experience in interior execution and customer
            relationship management, Balaji plays a key role in bridging
            production, site execution, and client coordination at KR Interior
            and Designs.
          </p>
          <p>
            He oversees project execution, production coordination, and ensures
            smooth communication with clients throughout the project. With a
            client-focused approach and a strong execution mindset, he ensures
            timely delivery, quality, and a seamless overall experience.
          </p>
        </div>
        <div className="founder-image about-reveal">
          <img
            src="https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/Balaji.png"
            alt="Founder of KR Interior Designs"
            loading="lazy"
          />
        </div>
      </section>

      {/* YouTube */}
      <section className="motion-section">
        <div className="motion-heading about-reveal">
          <span className="eyebrow">05 — A CLOSER LOOK</span>
          <h2>
            Our work, <em>in motion.</em>
          </h2>
          <p>
            Step inside our world and discover the details that bring every
            design to life.
          </p>
        </div>

        <div className="video-frame about-reveal">
          <iframe
            src="https://www.youtube.com/embed/wqfdNqw2x6s"
            title="KR Interior Designs project showcase"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="about-cta about-reveal">
        <span className="eyebrow">06 — LET'S CREATE SOMETHING BEAUTIFUL</span>
        <h2>
          Your space.
          <br />
          <em>Our shared vision.</em>
        </h2>
        <p>
          Have a project in mind? Let's talk about the space you've always
          imagined.
        </p>
        <a
          // href="/contact"
          className="about-button"
          onClick={() => onContactClick()}
        >
          Discuss Your Project <span>↗</span>
        </a>
      </section>
    </main>
  );
}
