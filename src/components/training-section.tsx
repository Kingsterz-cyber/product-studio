import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { trainingAreas } from "../lib/site";

const descriptions = [
  "Identify the main components and understand how a generator produces power.",
  "Explore engine operation, fuel delivery, cooling and lubrication.",
  "Understand alternators, controls and electrical protection basics.",
  "Learn what to check during routine inspections and planned servicing.",
  "Follow a step-by-step approach to finding common generator faults.",
];

export function TrainingSection() {
  return (
    <section
      id="training"
      className="section studio-gradient-section training-index-section"
      aria-labelledby="training-title"
    >
      <div className="container studio-editorial-grid">
        <div className="studio-editorial-copy">
          <span className="eyebrow studio-eyebrow">PRACTICAL TECHNICAL TRAINING</span>
          <h2 id="training-title">
            Understand the system.
            <br />
            <em>Develop the skill.</em>
          </h2>
          <p>
            Connect the parts you see with the principles behind them. Explore generator operation,
            maintenance and a clearer approach to fault finding.
          </p>
          <p>
            Tell us your experience, equipment and learning goals—whether you are starting out or
            planning training for your team.
          </p>
          <Link
            to="/contact"
            search={{ subject: "Technical training enquiry" }}
            className="button primary studio-cta"
          >
            Enquire About Training <ArrowUpRight size={18} />
          </Link>
          <small>
            Proposed learning areas. Course availability, dates, format and qualifications must be
            confirmed.
          </small>
        </div>
        <ol className="studio-index-list" aria-label="Training areas">
          {trainingAreas.map((area, index) => (
            <li key={area}>
              <Link
                to="/contact"
                search={{ subject: `Training enquiry: ${area}` }}
                className="studio-index-row"
              >
                <span className="numeric studio-row-number">0{index + 1}</span>
                <span className="studio-row-copy">
                  <strong>{area}</strong>
                  <span>{descriptions[index]}</span>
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
