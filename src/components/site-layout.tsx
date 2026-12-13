import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, ArrowRight, Zap } from "lucide-react";
import { companyName, companyDescriptor } from "../lib/site";
const navigation = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/training", label: "Training" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark">
        <Zap size={24} strokeWidth={2.4} />
      </span>
      <span>
        <strong>
          {companyName}
          <span className="brand-dot">.</span>
        </strong>
        <small>{companyDescriptor}</small>
      </span>
    </span>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setReady(true), []);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" aria-label="Powerline Engineering home">
          <Brand />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to} className={path === n.to ? "active" : ""}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          search={{ subject: "Request a Quote" }}
          className="button primary header-quote"
        >
          Request a Quote <ArrowUpRight size={16} />
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        {ready && (
          <span data-testid="app-ready" className="sr-only">
            Navigation ready
          </span>
        )}
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <Link to="/contact" search={{ subject: "Request a Quote" }} className="button primary">
            Request a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}
export function ClosingCTA() {
  return (
    <section className="closing-cta">
      <div className="container closing-inner">
        <div>
          <span className="eyebrow gold">LET'S TALK POWER</span>
          <h2>
            Every power challenge.
            <br />A practical way forward.
          </h2>
          <p>Parts, technical services or practical training. Let’s find your solution.</p>
        </div>
        <Link to="/contact" className="button primary">
          Contact Our Team <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/">
              <Brand />
            </Link>
            <p>
              Generator components.
              <br />
              Engineering solutions.
              <br />
              Knowledge that powers progress.
            </p>
            <span className="working-label">Working identity · company name to be confirmed</span>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.slice(1).map((n) => (
              <Link key={n.to} to={n.to}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Our expertise</h3>
            <Link to="/services">Generator maintenance</Link>
            <Link to="/services">Repair & diagnostics</Link>
            <Link to="/services">Electromechanical services</Link>
            <Link to="/training">Technical training</Link>
          </div>
          <div>
            <h3>Start a conversation</h3>
            <p>
              Tell us about your power system
              <br />
              and what you need.
            </p>
            <Link to="/contact" className="text-link">
              Make an enquiry <ArrowRight size={16} />
            </Link>
            <p className="contact-placeholder">
              Company contact details
              <br />
              to be supplied.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {companyName} Engineering. All rights reserved.
          </span>
          <span>Precision in every connection.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
