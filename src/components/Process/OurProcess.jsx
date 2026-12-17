import React, { useEffect, useId, useRef, useState } from "react";
import "./OurProcess.css";
import { SplitText } from "../MotionNew";

const ICONS = {
  consultation: (
    <>
      {/* Chat bubbles */}
      <path d="M3 5h10a2 2 0 012 2v6a2 2 0 01-2 2H8l-4 3v-3H3a2 2 0 01-2-2V7a2 2 0 012-2z" />
      <path d="M11 10h9a2 2 0 012 2v5a2 2 0 01-2 2h-2v3l-4-3h-3a2 2 0 01-2-2" />
    </>
  ),

  measure: (
    <>
      {/* 3D Design monitor */}
      <path d="M3 3h18v14H3z" />
      <path d="M8 21h8M12 17v4" />
      <path d="M12 6l4 2v5l-4 2-4-2V8l4-2z" />
      <path d="M8 8l4 2 4-2M12 10v5" />
    </>
  ),

  design: (
    <>
      {/* Design approval checklist */}
      <path d="M5 3h11l5 5v13H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
      <path d="M16 3v5h5" />
      <path d="M7 11l1.5 1.5L11 10M13 12h5" />
      <path d="M7 16l1.5 1.5L11 15M13 17h5" />
    </>
  ),

  material: (
    <>
      {/* In-house production / factory */}
      <path d="M2 13l5-4 5 4V9l5 4V7h5v14H2z" />
      <path d="M6 17h3v4H6zM13 17h3v4h-3z" />
      <path d="M18 3h3l1 10h-5z" />
      <path d="M19 3V1h2v2" />
      <path d="M17 6h4" />
    </>
  ),

  execution: (
    <>
      {/* Material delivery truck */}
      <path d="M2 7h13v11H2z" />
      <path d="M15 11h4l4 4v3h-8z" />
      <path d="M19 11v4h4" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="M2 11h8M2 14h6M2 17h3" />
    </>
  ),

  handover: (
    <>
      {/* Project handover / house */}
      <path d="M2 11L12 2l10 9" />
      <path d="M4 9v12h16V9" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
};

const DEFAULT_STEPS = [
  {
    icon: "consultation",
    title: "Order Confirmed",
    text: "We confirm your order and project details.",
  },
  {
    icon: "measure",
    title: "3D Design",
    text: "We create 3D designs for your approval.",
  },
  {
    icon: "design",
    title: "Design Approval",
    text: "You approve the design and final quotation.",
  },
  {
    icon: "material",
    title: "In-house Production",
    text: "We manufacture at our own factory.",
  },
  {
    icon: "execution",
    title: "Material Delivery",
    text: "We deliver materials to your site on time.",
  },
  {
    icon: "handover",
    title: "Project Handover",
    text: "We complete the work and hand over your space.",
  },
];

export default function OurProcess({
  title = "Our Process",
  subtitle = "A simple and transparent process, from concept to completion.",
  steps = DEFAULT_STEPS,
  showDescriptions = true,
  id,
}) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const headingId = useId();

  useEffect(() => {
    const element = sectionRef.current;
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
      {
        threshold: 0.1,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`proc ${visible ? "is-visible" : ""}`}
      aria-labelledby={headingId}
      style={{ "--n": steps.length }}
    >
      <div className="proc-card">
        <header className="proc-head">
          <SplitText text={title} className="h2" />
          {subtitle && <SplitText text={subtitle} as="p" className="" />}
        </header>

        <ol className="proc-list">
          {steps.map((step, index) => (
            <li
              className="proc-step"
              key={`${step.title}-${index}`}
              style={{ "--i": index }}
            >
              <span className="proc-icon" aria-hidden="true">
                {typeof step.icon === "string" && ICONS[step.icon] ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ICONS[step.icon]}
                  </svg>
                ) : (
                  step.icon
                )}
              </span>

              <div className="proc-text">
                <h3>
                  <span className="proc-num">{index + 1}.</span> {step.title}
                </h3>
                {showDescriptions && step.text && (
                  <SplitText text={step.text} as="p" className="" />
                )}
              </div>

              {index < steps.length - 1 && (
                <span
                  className="proc-connector"
                  aria-hidden="true"
                  style={{ "--i": index }}
                >
                  <span className="proc-connector-fill" />
                  <span className="proc-connector-runner" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
