import React, { useEffect, useId, useRef, useState } from "react";
import "./OutletTimeline.css";
import AnimatedText, { SplitText } from "../MotionNew";
/* Edit this list: one object per step. Put your own photos in /public/images/ and use "/images/xxx.jpg". */
const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;
const DEFAULT_STEPS = [
  {
    year: "2014",
    title: "A small workshop with a big idea",
    text: "We started with one workshop and a simple promise: furniture that makes a house feel like home.",
    points: ["Handmade pieces", "First 50 happy families"],
    image: img("photo-1616486338812-3dadae4b4ace"),
    alt: "Cosy living room with a handcrafted armchair",
  },
  {
    year: "2016",
    title: "Our first outlet opens",
    text: "Customers could finally see, touch and test every piece before taking it home.",
    points: ["Walk-in showroom", "Free design advice"],
    image: img("photo-1600607687939-ce8a6c25118c"),
    alt: "Warm showroom with sofas and lighting",
  },
  {
    year: "2019",
    title: "Custom and modular ranges",
    text: "We added made-to-measure sofas, wardrobes and modular kitchens, built around your space.",
    points: ["Made to measure", "Modular kitchens"],
    image: img("photo-1600607687920-4e2a09cf159d"),
    alt: "Bright modular kitchen",
  },
  {
    year: "2022",
    title: "A bigger, brighter showroom",
    text: "A new outlet with room displays, a material library and a dedicated delivery team.",
    points: ["Room displays", "On-time delivery"],
    image: img("photo-1600210492486-724fe5c67fb0"),
    alt: "Large showroom with styled room displays",
  },
  {
    year: "Today",
    title: "10,000+ happy homes",
    text: "From a single outlet to a trusted name, and we are still designing around you.",
    points: ["4.9/5 customer rating", "Support after delivery"],
    image: img("photo-1497366754035-f200968a6e72"),
    alt: "Finished interior ready to move in",
  },
];
const DEFAULT_STEP = [
  {
    title: "Automatic Edge Banding Machine",
    text: "Applies edge bands to plywood and MDF boards, delivering a seamless, durable and premium finish.",
    points: [
      {
        text: "Neat & Durable Edges",
        icon: "bi-layers",
      },
      {
        text: "Consistent Finish",
        icon: "bi-crosshair",
      },
      {
        text: "High Production Accuracy",
        icon: "bi-speedometer2",
      },
    ],
    image:
      "https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/AutomaticEdge.png",
  },
  {
    title: "CNC Multi-Boring Machine",
    text: "Designed for precise and efficient drilling operations, this machine creates accurate holes for cabinet assembly, hinges and modular furniture hardware.",
    points: [
      {
        text: "Precision Drilling",
        icon: "bi-tools",
      },
      {
        text: "Accurate Hole Positioning",
        icon: "bi-crosshair",
      },
      {
        text: "Faster Production",
        icon: "bi-stopwatch",
      },
    ],
    image:
      "https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/CNCMulti-BoringMachine.png",
  },
  {
    title: "Hydraulic Hot Press Machine",
    text: "Uses controlled heat and hydraulic pressure to bond laminate sheets with plywood and other board materials. It ensures strong adhesion, smooth surfaces and a uniform finish.",
    points: [
      {
        text: "Strong Laminate Bonding",
        icon: "bi-layers",
      },
      {
        text: "Uniform Surface Finish",
        icon: "bi-stars",
      },
      {
        text: "Consistent Pressure",
        icon: "bi-speedometer2",
      },
    ],
    image:
      "https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/HydraulicHotPressMachine.png",
  },
  {
    title: "Sliding Table Panel Saw",
    text: "Designed for accurate cutting of plywood, MDF and laminate boards into required dimensions. Its sliding table mechanism supports smooth material handling and precise panel sizing.",
    points: [
      {
        text: "Precision Panel Cutting",
        icon: "bi-gear",
      },
      {
        text: "Smooth Board Handling",
        icon: "bi-layers",
      },
      {
        text: "Accurate Dimensions",
        icon: "bi-rulers",
      },
    ],
    image:
      "https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/SlidingTablePanelSaw.png",
  },
  {
    title: "CNC Router Machine",
    text: "Uses computer-controlled cutting technology to create precise shapes, grooves, patterns and customised designs on board materials. It supports detailed work with consistent accuracy.",
    points: [
      {
        text: "Computer-Controlled Cutting",
        icon: "bi-cpu",
      },
      {
        text: "Customised Designs",
        icon: "bi-layers",
      },
      {
        text: "Detailed Surface Routing",
        icon: "bi-bounding-box",
      },
    ],
    image:
      "https://br-curly-dew-bdnv07fz.storage.c-8.us-east-2.aws.neon.tech/fixedimage/CNCRouterMachine.png",
  },
];
const pad = (n) => String(n).padStart(2, "0");

export default function OutletTimeline({
  // description:    "A modern, well-equipped facility that ensures accurate, durable and high-quality interior production, from material preparation to final finishing.",

  eyebrow = "OUR IN-HOUSE MANUFACTURING",
  title = "Where Ideas Take Shape, Precision Builds Quality",
  steps = DEFAULT_STEP,
  id,
}) {
  const headingId = useId();
  const trackRef = useRef(null);
  const stepRefs = useRef([]);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState({}); // steps that have appeared once (used for the phone layout)

  // 1) the step that crosses the middle of the screen becomes the active one -> changes the image
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        }),
      { rootMargin: "-49% 0px -49% 0px", threshold: 0 },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [steps.length]);

  // 2) reveal each step the first time it is seen
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setSeen(Object.fromEntries(steps.map((_, i) => [i, true])));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen((s) => ({ ...s, [e.target.dataset.index]: true }));
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.2 },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [steps.length]);

  // 3) the vertical line fills while you scroll through the timeline
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = null;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height),
      );
      el.style.setProperty("--tl-progress", p.toFixed(4));
      raf = null;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (i) =>
    stepRefs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

  return (
    <section id={id} className="tl" aria-labelledby={headingId}>
      <div className="tl-wrap">
        <header className="tl-head">
          <p className="tl-eyebrow">{eyebrow}</p>
          <SplitText text={title} className="h2" />
        </header>

        <div className="tl-layout">
          {/* ---------- left: one-sided timeline ---------- */}
          <div className="tl-track" ref={trackRef}>
            <span className="tl-line" aria-hidden="true">
              <span className="tl-line-fill" />
            </span>
            <ol className="tl-list">
              {steps.map((s, i) => (
                <li
                  key={i + s.title}
                  ref={(el) => (stepRefs.current[i] = el)}
                  data-index={i}
                  className={`tl-step ${i === active ? "is-active" : ""} ${i < active ? "is-past" : ""} ${seen[i] ? "is-in" : ""}`}
                  aria-current={i === active ? "step" : undefined}
                >
                  <div className="tl-body">
                    <button
                      type="button"
                      className="tl-dot"
                      aria-label={`Go to ${s.year}`}
                      onClick={() => goTo(i)}
                    />
                    <span className="tl-year">
                      <b>{pad(active + 1)}</b> / {pad(steps.length)}
                    </span>
                    <SplitText text={s.title} className="h2" />

                    {/* <h3>{s.title}</h3>| */}
                    <p>{s.text}</p>
                    {s.points?.length > 0 && (
                      <ul className="tl-points">
                        {s.points.map((p, index) => (
                          <li key={index}>
                            <i
                              style={{ fontSize: 20, padding: "0 10px" }}
                              className={`bi ${p.icon}`}
                              aria-hidden="true"
                            />
                            {p.text}
                          </li>
                        ))}
                      </ul>
                    )}
                    {/* {s.points?.length > 0 && (
                      <ul className="tl-points">
                        {s.points.map((p) => (
                          <li key={p}>
                            <i
                              style={{ fontSize: 20, padding: 10 }}
                              className={`bi bi-building`}
                              aria-hidden="true"
                            />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )} */}
                    {/* phones and tablets: the picture sits below the text */}
                    <figure className="tl-step-img">
                      <img
                        src={s.image}
                        alt={s.alt || s.title}
                        loading="lazy"
                      />
                    </figure>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* ---------- right: sticky picture that changes while you scroll (desktop) ---------- */}
          <div className="tl-stage">
            <div className="tl-frame">
              {steps.map((s, i) => (
                <img
                  key={s.image + i}
                  className={i === active ? "is-active" : ""}
                  src={s.image}
                  alt={s.alt || s.title}
                  aria-hidden={i !== active}
                />
              ))}
              {/* <span className="tl-badge" key={`b${active}`}>
                {steps[active].year}
              </span> */}
              <span className="tl-counter">
                <b>{pad(active + 1)}</b> / {pad(steps.length)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
