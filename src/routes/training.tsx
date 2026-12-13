import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Wrench, Zap, Cog, Search } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { pageHead, trainingAreas } from "../lib/site";
import workshop from "../assets/engineering-workshop.png.asset.json";
export const Route = createFileRoute("/training")({
  head: () =>
    pageHead(
      "Practical Technical Training",
      "Explore generator systems, diesel engine principles, maintenance and troubleshooting training enquiries.",
    ),
  component: Training,
});
const descriptions = [
  "Understand the parts of a generator and how they work together to produce power.",
  "Explore diesel engine components, operating principles and supporting systems.",
  "Learn the fundamentals of alternators, controls and electrical protection.",
  "Develop an understanding of planned inspections and maintenance practices.",
  "Build a structured approach to investigating common system faults.",
];
const icons = [BookOpen, Cog, Zap, Wrench, Search];
function Training() {
  return (
    <>
      <PageIntro
        eyebrow="KNOWLEDGE THAT POWERS PROGRESS"
        title={
          <>
            Understand the system.
            <br />
            <span>Develop the skill.</span>
          </>
        }
        description="Practical technical learning that connects equipment, engineering principles and real-world thinking."
      />
      <div className="container training-intro">
        <div>
          <span className="eyebrow">FROM PRINCIPLES TO PRACTICE</span>
          <h2>
            Get closer to
            <br />
            how power works.
          </h2>
          <p>
            Explore technical training around generator and electromechanical systems. Tell us your
            background and learning goals so the appropriate scope can be discussed.
          </p>
          <Link
            to="/contact"
            search={{ subject: "Technical training enquiry" }}
            className="button primary"
          >
            Enquire About Training <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="intro-visual">
          <img
            src={workshop.url}
            alt="Representative technical workshop learning environment"
            width={1792}
            height={1008}
            fetchPriority="high"
          />
          <span className="photo-credit">Representative learning imagery</span>
        </div>
      </div>
      <section className="section alternate-section">
        <div className="container">
          <span className="eyebrow">POTENTIAL TRAINING AREAS</span>
          <h2>Build your technical foundation.</h2>
          <p className="training-disclaimer">
            Proposed subject areas. Course availability, dates, format and qualifications have not
            been supplied and must be confirmed.
          </p>
          <div className="training-area-grid">
            {trainingAreas.map((t, i) => {
              const Icon = icons[i] ?? BookOpen;
              return (
                <article key={t}>
                  <Icon size={27} strokeWidth={1.4} />
                  <span className="training-area-number">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{descriptions[i]}</p>
                  <Link
                    to="/contact"
                    search={{ subject: `Training enquiry: ${t}` }}
                    className="text-link"
                  >
                    Enquire about this area <ArrowUpRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
