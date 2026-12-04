import React, { useEffect, useId, useRef, useState } from "react";
import "./FAQ.css";

const DEFAULT_ITEMS = [
  {
    question: "What services do you provide for residential interiors?",
    answer:
      "We provide complete interior solutions, including space planning, modular kitchens, wardrobes, TV units, pooja units, false ceilings, lighting and customized furniture.",
  },
  {
    question:
      "Can I customize the designs according to my preferences and budget?",
    answer:
      "Yes. Our designs are tailored to your lifestyle, functional requirements, preferred style and budget. We discuss suitable materials and finishes before finalizing the proposal.",
  },
  {
    question: "Do you provide 3D designs before starting the work?",
    answer:
      "Yes. We prepare design visualizations to help you understand the proposed layout, colours, materials and overall appearance before execution.",
  },
  {
    question: "How do you calculate the quotation for an interior project?",
    answer:
      "The quotation is based on the project scope, measurements, design details, selected materials, finishes, hardware and accessories. Sharing a floor plan helps us prepare an initial estimate.",
  },
  {
    question: "How long does it take to complete an interior project?",
    answer:
      "The timeline depends on the size of the space, scope of work, design approvals, material selection and site conditions. A project schedule is discussed after understanding the requirements.",
  },
  {
    question: "Do you handle manufacturing, installation and final handover?",
    answer:
      "Yes. We coordinate the required production, delivery and on-site installation activities, followed by quality checks and project handover as per the agreed scope.",
  },
];

export default function FAQ({
  title = "Frequently",
  titleSoft = "asked questions",
  items = DEFAULT_ITEMS,
  id = "faqs",
}) {
  const ref = useRef(null);
  const headingId = useId();

  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(0);

  // Trigger the entrance animation when the section enters the viewport
  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`faq-section ${visible ? "is-visible" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="container-fluid faq-container">
        <div className="row faq-layout">
          {/* Left heading */}
          <div className="col-lg-5 faq-heading-col">
            <h2 id={headingId} className="faq-heading">
              <span className="faq-title-main">{title}</span>
              <span className="faq-title-soft">{titleSoft}</span>
            </h2>
          </div>

          {/* Right FAQ accordion */}
          <div className="col-lg-7 faq-content-col">
            <div className="faq-list">
              {items.map((item, index) => {
                const isOpen = open === index;
                const answerId = `${headingId}-answer-${index}`;

                return (
                  <article
                    className={`faq-item ${isOpen ? "is-open" : ""}`}
                    key={item.question}
                    style={{ "--faq-index": index }}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpen(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                    >
                      <span className="faq-question-text">{item.question}</span>

                      <span
                        className={`faq-toggle ${
                          isOpen ? "is-minus" : "is-plus"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={answerId}
                      className={`faq-answer-wrap ${
                        isOpen ? "is-expanded" : ""
                      }`}
                      aria-hidden={!isOpen}
                      inert={!isOpen}
                    >
                      <div className="faq-answer-inner">
                        <p className="faq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
