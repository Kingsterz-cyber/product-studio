import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  Gauge,
  PanelsTopLeft,
  RefreshCw,
  Wrench,
} from "lucide-react";

const serviceOptions = [
  {
    icon: Activity,
    title: "Emergency Diagnostics & Repair",
    description: "Methodical troubleshooting for generator breakdowns, starting faults and power interruptions.",
  },
  {
    icon: CalendarCheck,
    title: "Preventive Maintenance",
    description: "Scheduled inspections, fluid and filter replacement, and maintenance planning for your equipment.",
  },
  {
    icon: PanelsTopLeft,
    title: "ATS & Synchronization Panels",
    description: "Enquiries for Automatic Transfer Switch commissioning, panel wiring and load-balancing requirements.",
  },
  {
    icon: RefreshCw,
    title: "Alternator & AVR Service",
    description: "Alternator maintenance, voltage-stability investigation and AVR calibration requirements.",
  },
  {
    icon: Gauge,
    title: "Load Bank & Insulation Testing",
    description: "Step-load capacity testing, thermal observations and insulation-verification enquiries.",
  },
  {
    icon: Wrench,
    title: "Field Troubleshooting",
    description: "On-site mechanical and electrical fault finding, with the scope agreed before work begins.",
  },
];

export function ServicesGrid() {
  return (
    <section id="services" className="section services-cards-section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ELECTROMECHANICAL SERVICES</span>
            <h2 id="services-title">
              Practical support for
              <br />
              <em>the whole power system.</em>
            </h2>
          </div>
          <p>
            Choose the closest service area. Scope, suitability and scheduling are confirmed on enquiry.
          </p>
        </div>
        <div className="services-card-grid">
          {serviceOptions.map((service, index) => (
            <article
              className="service-option-card"
              key={service.title}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="service-option-topline">
                <span className="service-option-icon">
                  <service.icon size={23} strokeWidth={1.5} />
                </span>
                <span className="numeric">0{index + 1}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link
                to="/contact"
                search={{ subject: `Service enquiry: ${service.title}` }}
                className="service-option-action"
              >
                Discuss this service <ArrowUpRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
