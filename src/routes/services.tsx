import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { pageHead, services } from "../lib/site";
import workshop from "../assets/engineering-workshop.png.asset.json";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Electromechanical Services",
      "Generator maintenance, repair, electromechanical support and technical diagnostics.",
    ),
  component: Services,
});
function Services() {
  return (
    <>
      <PageIntro
        eyebrow="ENGINEERING IN ACTION"
        title={
          <>
            Technical expertise.
            <br />
            <span>Powerful possibilities.</span>
          </>
        }
        description="Generator maintenance, repair and electromechanical support. A practical approach to keeping your systems performing."
      />
      <div className="container wide-editorial-image">
        <img
          src={workshop.url}
          alt="Representative generator workshop and maintenance technicians"
          width={1792}
          height={1008}
          fetchPriority="high"
        />
        <span className="photo-credit">
          Representative imagery · not company facilities or employees
        </span>
      </div>
      {services.map((s, i) => (
        <section
          id={`service-${i}`}
          key={s.title}
          className={`service-detail section ${i % 2 ? "alternate-section" : ""}`}
        >
          <div className="container service-detail-grid">
            <span className="large-number">0{i + 1}</span>
            <div>
              <span className="eyebrow">ELECTROMECHANICAL SOLUTIONS</span>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <Link
                to="/contact"
                search={{ subject: `Service enquiry: ${s.title}` }}
                className="text-link"
              >
                Discuss your requirements <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="service-points">
              {s.points.map((p) => (
                <p key={p}>
                  <Check size={17} />
                  {p}
                </p>
              ))}
              <small>Scope, scheduling and suitability confirmed on enquiry.</small>
            </div>
          </div>
        </section>
      ))}
      <ClosingCTA />
    </>
  );
}
