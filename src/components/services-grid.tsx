import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const serviceOptions = [
  {
    title: "Emergency Generator Repair",
    description: "Help when your generator will not start, stops unexpectedly or loses power.",
  },
  {
    title: "Scheduled Servicing & Filter Changes",
    description: "Routine inspections, oil and filter changes to keep your equipment maintained.",
  },
  {
    title: "Automatic Power Switching (ATS Panels)",
    description: "Support for panels that switch your building between mains and generator power.",
  },
  {
    title: "Alternator Repair & Voltage Checks",
    description:
      "Investigate unstable voltage and problems with the part that produces electricity.",
  },
  {
    title: "Power Capacity & Safety Testing",
    description:
      "Check how your generator handles electrical loads and assess insulation condition.",
  },
  {
    title: "On-Site Fault Finding & Wiring",
    description:
      "Find mechanical and electrical faults at your site, with the work agreed before starting.",
  },
];

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="section studio-gradient-section services-index-section"
      aria-labelledby="services-title"
    >
      <div className="container studio-editorial-grid">
        <div className="studio-editorial-copy">
          <span className="eyebrow studio-eyebrow">ELECTROMECHANICAL SERVICES</span>
          <h2 id="services-title">
            Keep power running.
            <br />
            <em>Prevent costly downtime.</em>
          </h2>
          <p>
            From a generator that will not start to routine servicing, start with the problem you
            need solved. We’ll discuss your equipment and agree the right scope of work.
          </p>
          <Link
            to="/contact"
            search={{ subject: "Service enquiry" }}
            className="button primary studio-cta"
          >
            Request Service <ArrowUpRight size={18} />
          </Link>
          <small>Scope, suitability and scheduling are confirmed on enquiry.</small>
        </div>
        <ol className="studio-index-list" aria-label="Generator services">
          {serviceOptions.map((service, index) => (
            <li key={service.title}>
              <Link
                to="/contact"
                search={{ subject: `Service enquiry: ${service.title}` }}
                className="studio-index-row"
              >
                <span className="numeric studio-row-number">0{index + 1}</span>
                <span className="studio-row-copy">
                  <strong>{service.title}</strong>
                  <span>{service.description}</span>
                </span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
