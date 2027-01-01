import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  CircuitBoard,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers3,
} from "lucide-react";
import {
  profile,
  projects,
  experience,
  skillGroups,
  lab,
} from "@/lib/portfolio";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Journey } from "@/components/journey";

import { Contact } from "@/components/contact";

const skillIcons = [Code2, Database, CircuitBoard, Layers3];
function SectionHead({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-head">
      <div>
        <div className="section-label">
          <i />
          {label}
        </div>
        <h2>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div id="top" />
      <Header />
      <main id="main">
        <Journey />
        <section
          id="experience"
          className="experience-section shell section-space"
        >
          <SectionHead
            label="Experience"
            title="Where I’ve worked."
            description="I started with React dashboards. Today I work across the interface, API and database behind financial software."
          />
          <div className="experience-layout">
            <div className="experience-aside">
              <div className="aside-line" />
              <p>
                2.5 years building software for finance, education and commerce.
              </p>
              <a className="text-link" href={profile.resume} download>
                Full professional résumé <Download size={16} />
              </a>
            </div>
            <div className="experience-list">
              {experience.map((job, i) => (
                <article key={job.company} className="experience-row">
                  <div className="timeline-point">
                    <span />
                  </div>
                  <div className="experience-date">
                    <span>{job.period}</span>
                    {i === 0 && <small>Current</small>}
                    <span>{job.location}</span>
                  </div>
                  <div className="experience-info">
                    <h3>{job.company}</h3>
                    <div className="experience-role">{job.role}</div>
                    <p>{job.description}</p>
                    {job.work.length > 0 && (
                      <div className="experience-projects">
                        {job.work.map((slug) => {
                          const p = projects.find((x) => x.slug === slug);
                          return p ? (
                            <Link key={slug} href={"/work/" + slug + "/"}>
                              {p.name}
                              <ArrowUpRight size={12} />
                            </Link>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          id="expertise"
          className="expertise-section shell section-space"
        >
          <SectionHead
            label="Technical expertise"
            title="My engineering toolkit."
            description="I work across the stack, with a strong foundation in frontend engineering and a growing focus on reliable backend and AI integrations."
          />
          <div className="skills-grid">
            {skillGroups.map((group, i) => {
              const Icon = skillIcons[i];
              return (
                <article className="skill-card" key={group.name}>
                  <div className="skill-heading">
                    <span className="skill-icon">
                      <Icon size={22} />
                    </span>
                    <h3>{group.name}</h3>
                  </div>
                  <p>{group.description}</p>
                  <div className="tags">
                    {group.skills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="lab" className="lab-section shell section-space">
          <SectionHead
            label="Engineering lab"
            title="Outside client work."
            description="Personal projects and experiments where I explore architecture, real-time systems and product development."
          />
          <div className="lab-grid">
            {lab.map((p) => (
              <article className="lab-card" key={p.name}>
                <div className="lab-top">
                  <Braces size={21} />
                  <span>{p.tag}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    Explore project <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="lab-note">
                    {p.name === "UTube Backend"
                      ? "February 2024"
                      : "In development"}
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="about-section shell section-space">
          <div className="about-visual" aria-hidden="true">
            <div className="about-grid" />
            <div className="about-monogram">
              RK<span>.</span>
            </div>
            <div className="about-label">
              <span>Roshan Kumar</span>
              <span>Software engineer</span>
            </div>
          </div>
          <div className="about-copy">
            <div className="section-label">
              <i />
              About me
            </div>
            <h2>How I got here.</h2>
            <p>
              I started by building a shared code editor and a blog while
              studying IT in Greater Noida. Both taught me to think about what
              happens to someone’s work when they switch screens or come back
              later.
            </p>
            <p>
              That question followed me into my first frontend role at Plutonic.
              Today I work on the same problem at a different scale, from saving
              a dashboard view to helping accountants trace a figure back to its
              source.
            </p>
            <div className="milestones">
              <div>
                <strong>350+</strong>
                <span>
                  DSA problems solved
                  <br />
                  CodeStudio · Level 7 Expert
                </span>
              </div>
              <div>
                <strong>Cloud Foundations</strong>
                <span>AWS Academy Graduate</span>
              </div>
              <div>
                <strong>Cybersecurity</strong>
                <span>Cisco Certified Cybersecurity Professional</span>
              </div>
            </div>
            <div className="education-card">
              <GraduationCap size={26} />
              <div>
                <strong>B.Tech, Information Technology</strong>
                <span>Dronacharya Group of Institutions · June 2024</span>
              </div>
            </div>
            <a className="text-link" href="#contact">
              Get in touch <ArrowRight size={16} />
            </a>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
