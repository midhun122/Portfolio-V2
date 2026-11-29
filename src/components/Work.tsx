import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { links, projects, type Project } from "../data/portfolio";
import { SectionHead } from "./chrome";
import { fadeUp, viewportOnce } from "../lib/anim";

const detail: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: ({ i = 0, instant = false }: { i?: number; instant?: boolean }) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: instant ? 0 : 0.35,
      delay: instant ? 0 : 0.06 + i * 0.04,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const EASE = [0.22, 1, 0.36, 1] as const;

const panelInner: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: (instant: boolean = false) => ({
    opacity: 1,
    y: 0,
    transition: { duration: instant ? 0 : 0.32, delay: instant ? 0 : 0.06, ease: EASE },
  }),
  exit: (instant: boolean = false) => ({
    opacity: 0,
    y: -6,
    transition: { duration: instant ? 0 : 0.2, ease: EASE },
  }),
};

function ProjectLinks({ p }: { p: Project }) {
  return (
    <div className="work-links">
      <a href={p.github} target="_blank" rel="noopener">
        Source ↗
      </a>
      {p.live ? (
        <a href={p.live} target="_blank" rel="noopener">
          Live site ↗
        </a>
      ) : (
        <span className="missing">Live — soon</span>
      )}
    </div>
  );
}

/* A designed placeholder built from project data — never a fake screenshot. */
function ProjectPreview({ p, instant }: { p: Project; instant: boolean }) {
  if (p.preview === "phone" && p.shot) {
    return (
      <div className="feature-shot feature-shot--phone">
        <motion.div className="phone-mock" variants={detail} custom={{ i: 0, instant }}>
          <img
            src={p.shot}
            alt={`${p.name} app screen`}
            loading="lazy"
            width="779"
            height="1600"
          />
        </motion.div>
      </div>
    );
  }

  if (p.shot) {
    return (
      <div className="feature-shot">
        <motion.img
          src={p.shot}
          alt={`${p.name} interface`}
          loading="lazy"
          width="1892"
          height="862"
          variants={detail}
          custom={{ i: 0, instant }}
        />
      </div>
    );
  }

  return (
    <motion.div
      className="feature-shot feature-shot--fallback"
      variants={detail}
      custom={{ i: 0, instant }}
    >
      <div className="fallback-top">
        <span>{p.index} / {p.status}</span>
        <span>Preview</span>
      </div>
      <div className="fallback-center">
        <span className="fallback-mark" aria-hidden="true">{p.name.charAt(0)}</span>
        <span className="fallback-name">{p.name}</span>
        <span className="fallback-tag">{p.tagline}</span>
      </div>
      <div className="fallback-bottom">
        {p.stack.slice(0, 4).map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Work() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const reduce = useReducedMotion();

  return (
    <section className="section work-sec" id="work" aria-label="Selected work">
      <SectionHead
        index="01"
        label="Selected work"
        title="Things I shipped."
        note="A weather app that writes summaries, a QR toolkit, a prescription reader, and an event site. Pick one below to take a closer look."
        link={{ label: "GitHub", href: links.github }}
      />

      <motion.ol
        className="work-list"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        {projects.map((p) => {
          const isActive = p.id === activeId;
          const panelId = `project-panel-${p.id}`;
          return (
            <li className="project-item" key={p.id}>
              <button
                type="button"
                className={`work-row${isActive ? " is-active" : ""}`}
                onClick={() => setActiveId(p.id)}
                aria-expanded={isActive}
                aria-controls={panelId}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="row-num">{p.index}</span>
                {p.shot ? (
                  <span className="row-shot" aria-hidden="true">
                    <img src={p.shot} alt="" loading="lazy" width="1895" height="868" />
                  </span>
                ) : (
                  <span className="row-thumb" aria-hidden="true">{p.index}</span>
                )}
                <span className="row-main">
                  <span className="row-name">{p.name}</span>
                  <span className="row-tag">{p.tagline}</span>
                </span>
                <span className="row-year">{p.year}</span>
                <span className={`row-toggle${isActive ? " is-open" : ""}`} aria-hidden="true">
                  {isActive ? "−" : "+"}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    id={panelId}
                    className="project-panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.42, ease: EASE }}
                    style={{ overflow: "hidden" }}
                  >
                    <motion.div
                      className="project-panel-inner"
                      variants={panelInner}
                      custom={!!reduce}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                    >
                      <ProjectPreview p={p} instant={!!reduce} />

                      <div className="feature-body">
                        <motion.p className="row-meta" variants={detail} custom={{ i: 1, instant: !!reduce }}>
                          {p.index} · {p.year} · {p.status}
                        </motion.p>
                        <motion.h3 className="feature-name" variants={detail} custom={{ i: 2, instant: !!reduce }}>
                          {p.name}
                        </motion.h3>
                        <motion.p className="feature-tag" variants={detail} custom={{ i: 3, instant: !!reduce }}>
                          {p.tagline}
                        </motion.p>
                        <motion.p className="feature-desc" variants={detail} custom={{ i: 4, instant: !!reduce }}>
                          {p.description}
                        </motion.p>
                        <motion.div className="stack" variants={detail} custom={{ i: 5, instant: !!reduce }}>
                          {p.stack.map((t) => (
                            <span className="chip" key={t}>
                              {t}
                            </span>
                          ))}
                        </motion.div>
                        <motion.div variants={detail} custom={{ i: 6, instant: !!reduce }}>
                          <ProjectLinks p={p} />
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </motion.ol>
    </section>
  );
}
