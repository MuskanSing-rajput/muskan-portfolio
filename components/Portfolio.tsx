"use client";
import { FormEvent, PointerEvent, ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import {
  Menu,
  X,
  Download,
  Mail,
  ArrowUpRight,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Shield,
  Trophy,
  Palette,
} from "lucide-react";
import { profile, skills, jobs, projects } from "@/data/profile";

const nav = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"];
const stack = [
  "React.js",
  "Next.js",
  "React Native",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
];
const ease = [0.22, 1, 0.36, 1] as const;

const move = (e: PointerEvent<HTMLElement>) => {
  const t = e.currentTarget;
  const r = t.getBoundingClientRect();
  t.style.setProperty("--x", `${e.clientX - r.left}px`);
  t.style.setProperty("--y", `${e.clientY - r.top}px`);
};

const Resume = ({
  className = "",
  label = "Download Resume",
}: {
  className?: string;
  label?: string;
}) => (
  <a className={`btn ${className}`.trim()} href={profile.resume} download>
    <Download size={14} />
    {label}
  </a>
);

const Reveal = ({
  children,
  i = 0,
  className = "",
}: {
  children: ReactNode;
  i?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    onPointerMove={move}
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ delay: i * 0.08, duration: 0.65, ease }}
  >
    {children}
  </motion.div>
);

const CountUp = ({
  to,
  suffix = "",
  duration = 1.4,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease,
      onUpdate: (latest) => setVal(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <strong ref={ref}>
      {val}
      {suffix}
    </strong>
  );
};

const ParallaxTitle = ({
  children,
  className = "section-title",
}: {
  children: ReactNode;
  className?: string;
}) => {
  const words = typeof children === "string" ? children.split(" ") : null;
  const wordVariants = {
    hidden: { y: "105%", opacity: 0, rotate: 2 },
    visible: (idx: number) => ({
      y: "0%",
      opacity: 1,
      rotate: 0,
      transition: {
        delay: idx * 0.06,
        duration: 0.62,
        ease,
      },
    }),
  };

  return (
    <motion.div
      className="title-reveal-wrap"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      <h2 className={className} aria-label={typeof children === "string" ? children : undefined}>
        {words
          ? words.map((word, idx) => (
              <span className="title-word-mask" key={`${word}-${idx}`} aria-hidden>
                <motion.span
                  className="title-word-inner"
                  custom={idx}
                  variants={wordVariants}
                >
                  {word}
                </motion.span>
              </span>
            ))
          : (
            <span className="title-word-mask">
              <motion.span className="title-word-inner" custom={0} variants={wordVariants}>
                {children}
              </motion.span>
            </span>
          )}
      </h2>
      <motion.i
        className="title-rule"
        aria-hidden
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { delay: 0.14, duration: 0.78, ease },
          },
        }}
      />
    </motion.div>
  );
};

const ProjectRow = ({
  p,
}: {
  p: (typeof projects)[number];
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const hasImages = p.images && p.images.length > 0;
  const total = hasImages ? p.images.length : 0;

  useEffect(() => {
    if (total <= 1 || paused) return;
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % total);
    }, 3600);
    return () => clearInterval(timer);
  }, [total, paused]);

  const prev = () => setSlide((s) => (s - 1 + total) % total);
  const next = () => setSlide((s) => (s + 1) % total);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const mockY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const smoothMockY = useSpring(mockY, { stiffness: 110, damping: 24, mass: 0.3 });

  return (
    <div ref={rowRef} className="project-row-wrap">
      <Reveal className="card project">
        {hasImages ? (
          <div
            className={`shot-carousel ${p.mobile ? "is-mobile-carousel" : ""}`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-label={`${p.name} screenshots`}
          >
            <div className={p.mobile ? "carousel-mobile-stage" : "carousel-viewport"}>
              {p.mobile ? (
                <div className="carousel-phone-frame">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={p.images[slide]}
                      src={p.images[slide]}
                      alt={`${p.name} screenshot ${slide + 1}`}
                      className="carousel-img is-mobile-img"
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.45, ease }}
                    />
                  </AnimatePresence>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={p.images[slide]}
                    src={p.images[slide]}
                    alt={`${p.name} screenshot ${slide + 1}`}
                    className="carousel-img"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.45, ease }}
                  />
                </AnimatePresence>
              )}
            </div>

            {total > 1 && (
              <>
                <button
                  type="button"
                  className="carousel-btn is-prev"
                  onClick={prev}
                  aria-label={`Previous ${p.name} image`}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="carousel-btn is-next"
                  onClick={next}
                  aria-label={`Next ${p.name} image`}
                >
                  <ChevronRight size={18} />
                </button>
                <div className="carousel-dots" role="tablist" aria-label="Choose screenshot">
                  {p.images.map((_, idx) => (
                    <button
                      type="button"
                      key={idx}
                      role="tab"
                      aria-selected={idx === slide}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`carousel-dot ${idx === slide ? "is-active" : ""}`}
                      onClick={() => setSlide(idx)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className={`shot ${p.name === "Uptrender" ? "phone" : ""}`} aria-hidden>
            <motion.div className="screen" style={{ y: smoothMockY }}>
              <em>{p.name}</em>
              {[35, 60, 45, 75, 55, 90, 70, 100].map((h, k) => (
                <motion.i
                  key={k}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h * 0.5}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: k * 0.06 }}
                />
              ))}
            </motion.div>
          </div>
        )}
        <div>
          <h3>{p.name}</h3>
          <b className="project-kind">{p.kind}</b>
          <p>{p.text}</p>
          <p>
            <strong>My contribution:</strong> {p.work}
          </p>
          <ul className="tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="project-links">
            {p.links.map(([l, u]) => (
              <a key={u} href={u} target="_blank" rel="noreferrer">
                {l}
                <ArrowUpRight size={14} />
              </a>
            ))}
            {"apk" in p && p.apk && (
              <a href={p.apk.href} download={p.apk.filename}>
                {p.apk.label}
                <Download size={14} />
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [active, setActive] = useState("home");

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-42% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((el) => o.observe(el));

    const onResize = () => {
      if (window.innerWidth > 1120) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      o.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const { scrollYProgress } = useScroll();

  // Silky scroll-linked hero full-page zoom & parallax layers
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroProgress = useSpring(heroScroll, {
    stiffness: 95,
    damping: 26,
    mass: 0.3,
  });

  // Solid MUSKAN word expands smoothly to fill the viewport without over-allocating GPU tiles
  const textY = useTransform(heroProgress, [0, 0.85], [0, -110]);
  const textScale = useTransform(heroProgress, [0, 0.42, 0.9], [1, 2.1, 5.2]);
  const textOpacity = useTransform(heroProgress, [0, 0.72, 0.94], [1, 1, 0.35]);

  // Hollow outlined MUSKAN ghost overlay glints first, then solid expanding text overtakes the portrait
  const ghostOpacity = useTransform(heroProgress, [0.02, 0.14, 0.28, 0.42], [0, 0.85, 0.35, 0]);
  const ghostY = useTransform(heroProgress, [0, 0.85], [0, -110]);
  const ghostScale = useTransform(heroProgress, [0, 0.42, 0.9], [1, 2.1, 5.2]);

  // Solid front MUSKAN overlay smoothly fades in so the portrait seamlessly drops BEHIND the growing text
  const frontTextOpacity = useTransform(heroProgress, [0.1, 0.26, 0.72, 0.94], [0, 1, 1, 0.35]);

  // Dark full-page curtain blends seamlessly into the black ABOUT band
  const curtainOpacity = useTransform(heroProgress, [0.58, 0.94], [0, 1]);

  // Foreground portrait recedes behind the expanding text with a soft blur, then becomes invisible
  // Starts gently brightened so the portrait pops cleanly against the cool-gray hero
  const portraitY = useTransform(heroProgress, [0, 0.55], [0, 58]);
  const portraitScale = useTransform(heroProgress, [0, 0.55], [1, 0.86]);
  const portraitBlurPx = useTransform(heroProgress, [0.08, 0.44], [0, 16]);
  const portraitFilter = useMotionTemplate`brightness(1.1) contrast(1.03) saturate(1.05) blur(${portraitBlurPx}px)`;
  const portraitOpacity = useTransform(heroProgress, [0.14, 0.5], [1, 0]);

  // Background geometric arcs drift and slowly rotate while scaling out
  const arcsY = useTransform(heroProgress, [0, 1], [0, 100]);
  const arcsRotate = useTransform(heroProgress, [0, 1], [0, 26]);
  const arcsScale = useTransform(heroProgress, [0, 1], [1, 1.35]);

  // Hero metadata smoothly clears away early so the expanding typography owns the screen
  const uiFadeY = useTransform(heroProgress, [0, 0.28], [0, -32]);
  const uiOpacity = useTransform(heroProgress, [0, 0.24], [1, 0]);

  // About giant title expands dramatically across the full page width on scroll
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start end", "start 12%"],
  });
  const aboutProgress = useSpring(aboutScroll, {
    stiffness: 95,
    damping: 26,
    mass: 0.3,
  });
  const aboutTitleScale = useTransform(aboutProgress, [0, 0.58, 1], [0.52, 1.24, 1]);
  const aboutTitleY = useTransform(aboutProgress, [0, 1], [90, 0]);
  const aboutTitleOpacity = useTransform(aboutProgress, [0, 0.35, 1], [0.15, 0.95, 1]);
  const aboutArrowRotate = useTransform(aboutProgress, [0, 1], [-45, 0]);
  const aboutArrowScale = useTransform(aboutProgress, [0, 1], [0.72, 1]);

  // Marquee subtle scroll-driven horizontal shift
  const { scrollYProgress: marqueeScroll } = useScroll({
    target: marqueeRef,
    offset: ["start end", "end start"],
  });
  const marqueeX = useTransform(marqueeScroll, [0, 1], [0, -180]);

  const isCutout = profile.photo.toLowerCase().endsWith(".png");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setStatus("Sending…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!r.ok) throw new Error((await r.json()).error);
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus(`Message not sent. Please email ${profile.email}.`);
    }
    setBusy(false);
  }

  const social = (
    <>
      {profile.github && <a href={profile.github}>GitHub</a>}
      {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
      <a href={`mailto:${profile.email}`}>
        <Mail size={14} />
        Email
      </a>
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header">
        <div className="nav-shell">
          <motion.i className="progress" style={{ scaleX: scrollYProgress }} />
          <a href="#home" className="mark" onClick={() => setOpen(false)}>
            <span className="mark-box" aria-hidden>
              MS
            </span>
            <span className="mark-text">Muskan Singh</span>
          </a>

          <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary">
            {nav.map((n, idx) => (
              <span key={n} className="nav-item">
                {idx > 0 && (
                  <span className="nav-sep" aria-hidden>
                    /
                  </span>
                )}
                <a
                  href={`#${n.toLowerCase()}`}
                  className={active === n.toLowerCase() ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {n}
                  {active === n.toLowerCase() && (
                    <motion.span
                      layoutId="dot"
                      className="dot"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </a>
              </span>
            ))}
            <Resume className="mobile-only" label="Download Resume" />
          </nav>

          <div className="header-cta">
            <Resume label="Resume" />
          </div>

          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        {/* Pinned Editorial Poster Hero with Full-Page Expanding Text */}
        <section id="home" ref={heroRef}>
          <div className="hero-sticky">
            <motion.svg
              className="hero-arcs"
              style={{ y: arcsY, rotate: arcsRotate, scale: arcsScale }}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden
            >
              <circle
                cx="190"
                cy="60"
                r="340"
                fill="none"
                stroke="rgba(8,8,10,0.13)"
                strokeWidth="1"
              />
              <circle
                cx="1280"
                cy="760"
                r="280"
                fill="none"
                stroke="rgba(8,8,10,0.1)"
                strokeWidth="1"
              />
            </motion.svg>

            <motion.div
              className="hero-top"
              style={{ y: uiFadeY, opacity: uiOpacity }}
            >
              <motion.p
                className="hero-kicker"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease }}
              >
                <span className="kicker-eyebrow">Full Stack</span>
                <span className="kicker-highlight">MERN &amp; App Developer</span>
              </motion.p>
              <div className="hero-mobile-actions">
                <a className="btn solid" href="#projects">
                  View Work
                  <ArrowUpRight size={14} />
                </a>
                <Resume label="CV" />
              </div>
            </motion.div>

            <div className="hero-stage">
              {/* Solid background wordmark that expands to fill the entire viewport */}
              <div className="hero-wordmark-wrap" aria-hidden={false}>
                <motion.div
                  className="hero-wordmark-entrance"
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease }}
                >
                  <motion.h1
                    className="hero-wordmark"
                    style={{ y: textY, scale: textScale, opacity: textOpacity }}
                  >
                    Muskan
                  </motion.h1>
                </motion.div>
              </div>

              {/* Foreground cutout portrait that blurs, pulls back, and fades behind the growing text */}
              {profile.photo && (
                <motion.div
                  className="hero-portrait-wrap"
                  initial={{ opacity: 0, y: 42 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18, duration: 0.9, ease }}
                >
                  <motion.div
                    className="hero-portrait-scroll"
                    style={{
                      y: portraitY,
                      scale: portraitScale,
                      opacity: portraitOpacity,
                      filter: portraitFilter,
                    }}
                  >
                    <img
                      src={profile.photo}
                      alt="Muskan Singh"
                      className={`hero-photo ${isCutout ? "is-cutout" : "is-framed"}`}
                    />
                  </motion.div>
                </motion.div>
              )}

              {/* Solid foreground wordmark fading in as the text grows, pulling the portrait behind it */}
              <div className="hero-wordmark-wrap hero-wordmark-front" aria-hidden>
                <motion.span
                  className="hero-wordmark"
                  style={{ y: textY, scale: textScale, opacity: frontTextOpacity }}
                >
                  Muskan
                </motion.span>
              </div>

              {/* Hollow outlined overlay glinting across the portrait early in the scroll */}
              <div className="hero-wordmark-wrap hero-wordmark-over" aria-hidden>
                <motion.span
                  className="hero-wordmark hero-wordmark-ghost"
                  style={{ y: ghostY, scale: ghostScale, opacity: ghostOpacity }}
                >
                  Muskan
                </motion.span>
              </div>

              <motion.div
                className="hero-bottom-left"
                style={{ y: uiFadeY, opacity: uiOpacity }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.7, ease }}
              >
                <div className="hero-mini-actions">
                  <a className="btn solid" href="#projects">
                    View Work
                    <ArrowUpRight size={14} />
                  </a>
                  <Resume label="CV" />
                </div>
                <div className="hero-mini-social">{social}</div>
              </motion.div>

              <motion.a
                className="scroll-cue"
                style={{ y: uiFadeY, opacity: uiOpacity }}
                href="#about"
                aria-label="Scroll down to About"
              >
                <span>Scroll down</span>
                <ArrowDown size={22} strokeWidth={1.7} className="scroll-arrow" />
              </motion.a>
            </div>

            {/* Seamless obsidian fade merging the zoomed text into the dark ABOUT section */}
            <motion.div
              className="hero-curtain"
              style={{ opacity: curtainOpacity }}
              aria-hidden
            />
          </div>
        </section>

        {/* High-contrast dark About band with full-width expanding heading */}
        <section id="about" ref={aboutRef} className="section-dark about-band">
          <div className="wrap">
            <div className="about-title-wrap">
              <motion.h2
                className="about-title"
                style={{
                  scale: aboutTitleScale,
                  y: aboutTitleY,
                  opacity: aboutTitleOpacity,
                  transformOrigin: "left bottom",
                }}
              >
                About
              </motion.h2>
            </div>

            <div className="about-grid">
              <motion.div
                className="about-arrow-col"
                style={{ rotate: aboutArrowRotate, scale: aboutArrowScale, transformOrigin: "left top" }}
              >
                <ArrowUpRight className="giant-arrow" aria-hidden />
              </motion.div>

              <Reveal className="about-copy">
                <p>
                  I’m Muskan Singh, a Full Stack Developer at Quantech Trends Private Limited,
                  Raipur, Chhattisgarh, working on white-label web and mobile trading platforms. I
                  own features end to end: accessible interfaces, REST APIs, databases,
                  authentication and third-party integrations.
                </p>
                <p>
                  I care about applications that scale cleanly and feel effortless to use. Away
                  from work, I’m a sports player and an art and craft enthusiast — and I was an NCC
                  cadet during my school days.
                </p>

                <div className="stats-dark">
                  {[
                    { n: 1, suffix: "+", label: "year at Quantech Trends", dur: 0.9 },
                    { n: 4, suffix: "+", label: "featured projects", dur: 1.1 },
                    { n: 85, suffix: "%", label: "in MCA", dur: 1.6 },
                  ].map(({ n, suffix, label, dur }) => (
                    <div key={label}>
                      <CountUp to={n} suffix={suffix} duration={dur} />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <div className="marquee" ref={marqueeRef} aria-hidden>
          <motion.div style={{ x: marqueeX }}>
            <div>
              {[...stack, ...stack].map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Skills */}
        <section id="skills" className="section section-light">
          <div className="wrap">
            <ParallaxTitle>Technical Skills</ParallaxTitle>
            <div className="grid">
              {Object.entries(skills).map(([k, v], i) => (
                <Reveal key={k} i={i} className="card">
                  <h3>{k}</h3>
                  <ul className="tags">
                    {v.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section section-dark">
          <div className="wrap">
            <ParallaxTitle>Experience</ParallaxTitle>
            <div className="timeline timeline-dark">
              {jobs.map((j) => (
                <Reveal key={j.org}>
                  <h3>{j.role}</h3>
                  <p>
                    {j.org}
                    <br />
                    {j.date}
                  </p>
                  <ul>
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section section-light">
          <div className="wrap">
            <ParallaxTitle>Selected Projects</ParallaxTitle>
            <div className="work">
              {projects.map((p) => (
                <ProjectRow key={p.name} p={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section section-white">
          <div className="wrap">
            <ParallaxTitle>Education</ParallaxTitle>
            <div className="timeline">
              <Reveal>
                <h3>Master of Computer Applications (MCA)</h3>
                <p>
                  Mount Carmel College, Bangalore
                  <br />
                  2023 – 2025, 85%
                </p>
              </Reveal>
              <Reveal>
                <h3>B.Sc. Computer Science</h3>
                <p>
                  Nagarjuna Post Graduate College, Chhattisgarh
                  <br />
                  2021 – 2023, 70%
                </p>
              </Reveal>
              <Reveal>
                <h3>School education (CBSE)</h3>
                <p>Maharishi Vidya Mandir, Raipur</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Beyond */}
        <section id="beyond" className="section section-light">
          <div className="wrap">
            <ParallaxTitle>Beyond the Code</ParallaxTitle>
            <div className="grid three">
              {(
                [
                  [
                    Shield,
                    "NCC Cadet (School)",
                    "Discipline, leadership, teamwork and responsibility from my school days.",
                  ],
                  [
                    Trophy,
                    "Sports",
                    "A passion for sports, teamwork, consistency and an active lifestyle.",
                  ],
                  [
                    Palette,
                    "Art & Craft",
                    "Creativity, artistic expression and attention to detail.",
                  ],
                ] as const
              ).map(([Icon, t, d], i) => (
                <Reveal key={t} i={i} className="card">
                  <Icon size={24} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section section-dark">
          <div className="wrap">
            <ParallaxTitle>Let’s Build Something Amazing.</ParallaxTitle>
            <div className="contact-grid">
              <div className="contact-info">
                <p>
                  {profile.email}
                  <br />
                  <a href="tel:+919770626211">{profile.phone}</a>
                </p>
                <div className="contact-social">{social}</div>
              </div>
              <form onSubmit={send}>
                {["name", "email", "subject"].map((f) => (
                  <label key={f}>
                    {f[0].toUpperCase() + f.slice(1)}
                    <input
                      name={f}
                      type={f === "email" ? "email" : "text"}
                      required
                      maxLength={150}
                    />
                  </label>
                ))}
                <label>
                  Message
                  <textarea name="message" rows={5} required maxLength={3000} />
                </label>
                <input
                  name="company"
                  className="trap"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <button className="btn btn-dark" disabled={busy}>
                  Send message
                </button>
                <p className="status-msg" role="status">
                  {status}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
