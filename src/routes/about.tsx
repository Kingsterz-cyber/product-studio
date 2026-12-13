import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { pageHead } from "../lib/site";
import generator from "../assets/generator-studio.jpeg.asset.json";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Our Engineering Approach",
      "Generator components, electromechanical expertise and practical technical knowledge brought together.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        eyebrow="OUR APPROACH"
        title={
          <>
            Engineering with purpose.
            <br />
            <span>Power with perspective.</span>
          </>
        }
        description="Bringing generator components, electromechanical solutions and practical technical knowledge together."
      />
      <section className="section about-story">
        <div className="container intro-grid">
          <div className="intro-visual dark-photo">
            <img
              src={generator.url}
              alt="Supplied studio image of a diesel generator"
              width={1344}
              height={756}
              fetchPriority="high"
            />
            <span className="photo-credit">Supplied studio imagery</span>
          </div>
          <div>
            <span className="eyebrow">ONE CONNECTED APPROACH</span>
            <h2>
              The part. The expertise.
              <br />
              The understanding.
            </h2>
            <p>
              We provide generator components, electromechanical solutions and practical technical
              training to support power systems and develop technical capabilities.
            </p>
            <p>
              Our focus connects the equipment itself with the knowledge needed to maintain and
              understand it.
            </p>
            <Link to="/contact" className="text-link">
              Talk about your requirements <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section alternate-section">
        <div className="container">
          <span className="eyebrow">WHAT GUIDES THE APPROACH</span>
          <h2>Precision. Clarity. Practical thinking.</h2>
          <div className="about-values">
            {[
              {
                title: "Components",
                text: "Explore parts across the generator product range, with specifications confirmed for your application.",
              },
              {
                title: "Engineering",
                text: "Connect mechanical and electrical requirements with maintenance, repair and diagnostic support.",
              },
              {
                title: "Knowledge",
                text: "Develop understanding of power systems through practical technical learning.",
              },
            ].map((v, i) => (
              <div key={v.title}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
          <div className="truth-note">
            Company profile pending: the legal name, history, verified strengths and real workshop
            photographs have not yet been supplied. No certifications or company achievements are
            claimed.
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
