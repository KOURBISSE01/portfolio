// Adapted from MotionFolio (MIT), Copyright (c) 2026 Firdaus Zickrian.
// Original: src/components/MarqueeBanner.jsx. See THIRD_PARTY_NOTICES.md.
import { memo, useState } from "react";

const SKILLS = [
  "Machine Learning",
  "GenAI",
  "AI Agents",
  "Computer Vision",
  "RAG",
  "Web & mobile",
];

const MarqueeBanner = memo(function MarqueeBanner() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className={`marquee${paused ? " is-paused" : ""}`}
      aria-label="Domaines de spécialisation"
    >
      <div className="marquee-window">
        <div className="marquee-track">
          {[false, true].map((duplicate) => (
            <div
              className="marquee-group"
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
            >
              {SKILLS.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        className="marquee-toggle"
        type="button"
        aria-label={
          paused ? "Reprendre le défilement" : "Mettre le défilement en pause"
        }
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {paused ? (
            <path d="m8 5 11 7-11 7Z" />
          ) : (
            <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
          )}
        </svg>
      </button>
    </section>
  );
});

export default MarqueeBanner;
