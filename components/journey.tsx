"use client";
import { useRef, useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Pause,
  Play,
  MoveHorizontal,
} from "lucide-react";
import { profile, projects } from "@/lib/portfolio";
import { mountOrbit } from "./orbit";
import { Demo } from "./demo";
const stories = [
  "I built a review flow that lets accountants compare AI-extracted figures with the original document before they approve a return.",
  "I migrated 16 report types to a shared layout system. The tricky part was keeping tables readable when the browser split them across printed pages.",
  "I mapped seven P2P trading states into screens that tell buyers and sellers whose turn it is and what happens to their funds.",
  "I built student and admin portals that connect course payments, secure video lessons and automatically scored assessments.",
  "I built a negotiation flow where suppliers and customers can follow bids, counteroffers and accepted terms through to shipping documents.",
  "I built React dashboards for the product that became OZii, with drag-and-drop controls and saved state across visits.",
];
export function Journey() {
  const ref = useRef<HTMLCanvasElement>(null),
    pause = useRef(false);
  const [paused, toggle] = useState(false),
    [index, select] = useState(0);
  useEffect(() => mountOrbit(ref.current!, select, pause), []);
  return (
    <div className="journey" data-current={index}>
      <div className="universe">
        <div className="travel" aria-hidden="true" />
        <canvas
          ref={ref}
          aria-label="Project planets. Drag to orbit, or use the project navigation below."
        />
      </div>
      <div className="flight-layer">
        <div className="flight shell">
          <a
            href={
              index === projects.length
                ? "#experience"
                : "#" + projects[index].slug
            }
          >
            <ArrowDown size={15} />
            {index === 0
              ? "Scroll to explore"
              : index === projects.length
                ? "Experience"
                : projects[index].name}
          </a>
          <nav aria-label="Project navigation">
            {[{ name: "Home", slug: "top" }, ...projects].map((p, i) => (
              <a
                key={p.slug}
                href={"#" + p.slug}
                aria-label={p.name}
                aria-current={i === index ? "step" : undefined}
              >
                <i
                  aria-hidden="true"
                  style={{ backgroundImage: "url(/orbit/" + i + ".webp)" }}
                />
                <span>{p.name}</span>
              </a>
            ))}
          </nav>
          <div>
            <span>
              <MoveHorizontal size={16} /> Drag to orbit
            </span>
            <button
              aria-label={paused ? "Play motion" : "Pause motion"}
              onClick={() => {
                pause.current = !paused;
                toggle(!paused);
                window.dispatchEvent(new Event("scroll"));
              }}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          </div>
        </div>
      </div>
      <section className="stop shell">
        <div className="intro">
          <div className="chapter-label">
            <b /> Software Engineer · New Delhi
          </div>
          <h1>
            Roshan <br />
            Kumar<em>.</em>
          </h1>
          <p>
            I build React and Next.js applications that help people review tax
            returns, trace supply chains and trade digital assets.
          </p>
          <div className="launch">
            <a className="button primary" href="#work">
              Explore my work <ArrowDown size={17} />
            </a>
            <a className="button ghost" href={profile.resume} download>
              <Download size={16} /> Résumé
            </a>
          </div>
          <div className="hero-location">
            <span className="available">
              <i />
              {profile.availability}
            </span>
            <a href={profile.github}>
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href={profile.linkedin}>
              LinkedIn <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </section>
      <div id="work">
        {projects.map((p, i) => (
          <section
            className="stop shell"
            key={p.slug}
            data-project={i + 1}
            id={p.slug}
          >
            <div className="story">
              <div className="chapter-label">
                0{i + 1} / 0{projects.length} <b />
                {p.category}
              </div>
              <h2>
                {p.name}
                <em>.</em>
              </h2>
              <p>{stories[i]}</p>
              <Demo kind={p.visual} />
              <a href={"/work/" + p.slug + "/"}>
                Read the {p.name} case study <ArrowUpRight size={17} />
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
