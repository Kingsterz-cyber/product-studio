import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Cog,
  Wrench,
  GraduationCap,
  ShieldCheck,
  ChevronDown,
  Waves,
} from "lucide-react";
import { useState } from "react";
import generator from "../assets/generator-studio.jpeg.asset.json";
import workshop from "../assets/engineering-workshop.png.asset.json";
import { categories, products } from "../lib/catalog";
import { pageHead, services } from "../lib/site";
import { ProductCard } from "../components/product-card";
import { SocialProof } from "../components/social-proof";
import { ContactExperience } from "../components/contact-experience";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Power Built Beyond the Standard",
      "Explore generator parts, electromechanical services and practical technical training with Attestar.",
    ),
  component: Home,
});

function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={generator.url}
          alt="Industrial diesel generator in a dramatically lit studio"
          width={1344}
          height={756}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow gold">ATTESTAR POWER SYSTEMS</span>
          <h1 className="display">
            Power Built
            <br />
            <span>Beyond The</span>
            <br />
            Standard.
          </h1>
          <p>
            Generator components, electromechanical solutions and practical technical knowledge.
            Everything starts with a clearer understanding of your power system.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="button primary">
              Explore Products <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="button outline">
              Contact Engineering <ArrowUpRight size={17} />
            </Link>
          </div>
          <a href="#about" className="hero-explore">
            <span className="scroll-circle">
              <ChevronDown size={16} />
            </span>
            DISCOVER THE ATTESTAR APPROACH
          </a>
        </div>
        <div className="hero-caption">
          <span className="technical-line" />
          POWER SYSTEMS / PRECISION COMPONENTS
          <span className="image-credit">Supplied studio imagery</span>
        </div>
      </section>

      <div className="capability-strip">
        <div className="container">
          <span>
            <Cog size={19} /> Generator Parts
          </span>
          <span>
            <Wrench size={19} /> Electromechanical Solutions
          </span>
          <span>
            <GraduationCap size={21} /> Technical Training
          </span>
          <span className="strip-note">
            ONE CONNECTED APPROACH <ArrowUpRight size={17} />
          </span>
        </div>
      </div>

      <section id="about" className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-visual">
            <img
              src={workshop.url}
              alt="Representative technicians inspecting a diesel generator in a workshop"
              width={1792}
              height={1008}
              loading="lazy"
            />
            <span className="photo-caption">THE INTERSECTION OF KNOWLEDGE & ENGINEERING</span>
            <span className="photo-credit">Representative imagery · not company facilities</span>
          </div>
          <div className="intro-copy">
            <span className="eyebrow">ABOUT ATTESTAR</span>
            <h2>
              Engineering expertise.
              <br />
              <em>Reliable power solutions.</em>
            </h2>
            <p>
              Power is more than a machine. It’s the right component, the right expertise and the
              knowledge to bring it all together.
            </p>
            <p>
              We provide generator components, electromechanical solutions and practical technical
              training to support your power systems.
            </p>
            <div className="intro-pillars">
              <span>
                01 <strong>Quality components</strong>
              </span>
              <span>
                02 <strong>Technical expertise</strong>
              </span>
              <span>
                03 <strong>Practical knowledge</strong>
              </span>
            </div>
            <a href="#services" className="text-link">
              Explore our connected approach <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="section category-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR PRODUCT RANGE</span>
              <h2>
                The components behind
                <br />
                <em>reliable power.</em>
              </h2>
            </div>
            <div>
              <p>
                From essential filters to precision engine parts.
                <br />
                Find the components your system needs.
              </p>
              <Link to="/products" className="text-link">
                Explore all products <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to="/products"
                search={{ category: category.id }}
                className="category-card"
              >
                <span className="category-index numeric">0{index + 1}</span>
                <div className="category-image">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      width={260}
                      height={180}
                      loading="lazy"
                    />
                  ) : (
                    <div className="missing-category">
                      <Waves size={47} strokeWidth={1} />
                      <small>Product imagery to be supplied</small>
                    </div>
                  )}
                </div>
                <div className="category-title">
                  <h3>{category.name}</h3>
                  <ArrowUpRight size={19} />
                </div>
                <p>{category.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FEATURED COMPONENTS</span>
              <h2>
                Essential parts.
                <br />
                <em>Clearly presented.</em>
              </h2>
            </div>
            <Link to="/products" className="button light-outline">
              View Full Catalogue <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="product-grid featured-grid">
            {[products[0], products[27], products[15], products[2]].map(
              (product) => product && <ProductCard key={product.id} product={product} />,
            )}
          </div>
          <p className="catalog-note">
            Products from the supplied catalogue. Specifications and compatibility must be confirmed
            before ordering.
          </p>
        </div>
      </section>

      <section className="part-search-section">
        <div className="container part-search-inner">
          <div>
            <span className="eyebrow gold">THE RIGHT PART. LESS GUESSWORK.</span>
            <h2>Find the right component.</h2>
            <p>Search by product name, category, brand or part number.</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void navigate({ to: "/products", search: { q: query.trim().slice(0, 200) } });
            }}
          >
            <div className="search-field">
              <Search size={20} />
              <input
                aria-label="Search components or part numbers"
                maxLength={200}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Enter a part number or product name"
              />
              <button className="button primary" type="submit">
                Search <ArrowRight size={17} />
              </button>
            </div>
            <div className="search-suggestions">
              <span>EXPLORE</span>
              <Link to="/products" search={{ category: "filters" }}>
                Filters
              </Link>
              <Link to="/products" search={{ category: "engine" }}>
                Engine parts
              </Link>
              <Link to="/products" search={{ category: "electrical" }}>
                Electrical
              </Link>
            </div>
          </form>
        </div>
      </section>

      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">ELECTROMECHANICAL SOLUTIONS</span>
              <h2>
                Technical expertise that
                <br />
                <em>keeps systems running.</em>
              </h2>
            </div>
            <Link to="/services" className="text-link">
              View service details <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="services-home-grid">
            <div className="service-photo">
              <img
                src={workshop.url}
                alt="Representative generator maintenance environment"
                width={1792}
                height={1008}
                loading="lazy"
              />
              <span className="photo-credit">Representative engineering imagery</span>
            </div>
            <div className="service-list">
              {services.map((service, index) => (
                <Link to="/services" hash={`service-${index}`} key={service.title}>
                  <span className="service-number numeric">0{index + 1}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <ArrowUpRight size={21} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="training" className="training-promo">
        <img
          src={workshop.url}
          alt="Representative practical engineering learning environment"
          width={1792}
          height={1008}
          loading="lazy"
        />
        <div className="training-overlay" />
        <div className="container training-content">
          <span className="eyebrow gold">KNOWLEDGE THAT POWERS PROGRESS</span>
          <h2>
            Build technical knowledge.
            <br />
            Develop <span>practical skills.</span>
          </h2>
          <p>
            Get closer to the systems you work with. Explore practical training in generator
            systems, diesel engines and maintenance.
          </p>
          <Link
            to="/contact"
            search={{ subject: "Technical training" }}
            className="button primary"
          >
            Enquire About Training <ArrowUpRight size={18} />
          </Link>
          <span className="training-caption">HANDS-ON THINKING. REAL-WORLD UNDERSTANDING.</span>
          <small>Representative imagery · training details on enquiry</small>
        </div>
      </section>

      <section className="section strengths-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A CONNECTED APPROACH</span>
              <h2>
                Built around reliability.
                <br />
                <em>Driven by technical expertise.</em>
              </h2>
            </div>
            <p>
              Components, engineering and knowledge.
              <br />
              Three disciplines. One power-focused approach.
            </p>
          </div>
          <div className="strength-grid">
            {[
              {
                icon: Cog,
                title: "Generator-focused",
                text: "A product range built around generator components and maintenance needs.",
              },
              {
                icon: Wrench,
                title: "Engineering-led",
                text: "Mechanical and electrical support brought together in one place.",
              },
              {
                icon: GraduationCap,
                title: "Knowledge-driven",
                text: "Practical technical learning that connects understanding with equipment.",
              },
              {
                icon: ShieldCheck,
                title: "Clear & considered",
                text: "Confirm the specifications and compatibility before choosing a part.",
              },
            ].map((strength) => (
              <div key={strength.title}>
                <strength.icon size={25} strokeWidth={1.4} />
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SocialProof />
      <ContactExperience showSupport />
    </>
  );
}
