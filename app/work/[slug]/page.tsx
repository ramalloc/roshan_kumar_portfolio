import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers3,
} from "lucide-react";
import { profile, projects } from "@/lib/portfolio";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Demo } from "@/components/demo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p
    ? {
        title: p.name + " — Case study",
        description: p.description,
        alternates: { canonical: "/work/" + p.slug + "/" },
        openGraph: {
          title: p.name + " — Roshan Kumar",
          description: p.description,
          url: profile.url + "/work/" + p.slug + "/",
        },
      }
    : {};
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index],
    next = projects[(index + 1) % projects.length];
  return (
    <>
      <div id="top" />
      <Header />
      <main id="main" className="case-main shell" data-project={index + 1}>
        <Link href={"/#" + p.slug} className="case-back">
          <ArrowLeft size={17} /> Back to journey
        </Link>
        <div className="case-hero">
          <div>
            <div className="section-label">
              <i />
              {p.category}
            </div>
            <h1>
              {p.name}
              <span className="period">.</span>
            </h1>
            <p className="case-summary">{p.summary}</p>
            <p className="case-description">{p.description}</p>
            {p.productUrl && (
              <a
                href={p.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link product-link"
              >
                Visit {p.name} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <div className="case-details">
            <div>
              <span>Company</span>
              <strong>{p.company}</strong>
            </div>
            <div>
              <span>Role</span>
              <strong>{p.role}</strong>
            </div>
            <div>
              <span>Period</span>
              <strong>{p.period}</strong>
            </div>
          </div>
        </div>
        <div className="case-demo">
          <div
            className="case-orbit"
            aria-hidden="true"
            style={{ backgroundImage: "url(/orbit/" + (index + 1) + ".webp)" }}
          />
          <Demo kind={p.visual} />
        </div>
        <div className="case-metrics">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
        <div className="case-body">
          <aside className="case-aside">
            <div className="section-label">
              <i />
              Case study
            </div>
            <nav aria-label="Case study sections">
              <a href="#challenge">Challenge</a>
              <a href="#contribution">My contributions</a>
              <a href="#architecture">Workflow</a>
              <a href="#outcome">Outcome</a>
              <a href="#stack">Tech stack</a>
            </nav>
            <p>
              Professional work. Illustrations are conceptual, not proprietary
              screenshots.
            </p>
          </aside>
          <div className="case-article">
            <section id="challenge">
              <h2>The challenge</h2>
              <p>{p.challenge}</p>
            </section>
            <section id="contribution">
              <h2>My contributions</h2>
              <div className="contribution-list">
                {p.contributions.map((c) => (
                  <div key={c.title}>
                    <CheckCircle2 size={22} />
                    <div>
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section id="architecture">
              <h2>How the workflow fits together</h2>
              <p>
                A simplified, conceptual overview of the system interaction.
              </p>
              <div className="case-flow">
                {p.flow.map((f, i) => (
                  <div key={f}>
                    <span>
                      <Layers3 size={18} />
                      {f}
                    </span>
                    {i < p.flow.length - 1 && <ArrowRight size={15} />}
                  </div>
                ))}
              </div>
            </section>
            <section id="outcome">
              <h2>Outcome</h2>
              <div className="outcome-box">
                <span className="skill-icon">
                  <CheckCircle2 size={24} />
                </span>
                <p>{p.outcome}</p>
              </div>
            </section>
            <section id="stack">
              <h2>Technology stack</h2>
              <div className="tags large">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </section>
          </div>
        </div>
        <Link className="next-project" href={"/work/" + next.slug + "/"}>
          <div>
            <span>Next case study</span>
            <h2>{next.name}</h2>
          </div>
          <ArrowUpRight size={34} />
        </Link>
      </main>
      <Footer />
    </>
  );
}
