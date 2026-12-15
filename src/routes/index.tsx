import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, MessageCircle, Search } from "lucide-react";
import { useMemo } from "react";
import { z } from "zod";
import generator from "../assets/generator-studio.jpeg.asset.json";
import { categories, filterProducts, products } from "../lib/catalog";
import { pageHead, trainingAreas } from "../lib/site";
import { generalWhatsAppUrl } from "../lib/whatsapp";
import { ProductCard } from "../components/product-card";
import { ContactExperience } from "../components/contact-experience";
import { ServicesGrid } from "../components/services-grid";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional() }),
  head: () =>
    pageHead(
      "Generator Parts & Electromechanical Engineering",
      "Find generator spare parts, discuss electromechanical services and explore practical technical training with Attestar.",
    ),
  component: Home,
});

const hubCategories = categories.filter((category) =>
  ["filters", "engine", "electrical", "lubrication"].includes(category.id),
);

function Home() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const query = (search.q ?? "").slice(0, 200);
  const activeCategory = search.category ?? "";
  const setQuery = (value: string) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, q: value || undefined }),
      replace: true,
      resetScroll: false,
    });
  const setActiveCategory = (value: string) =>
    void navigate({
      to: ".",
      search: (prev) => ({ ...prev, category: value || undefined }),
      resetScroll: false,
    });
  const matchingProducts = useMemo(
    () => filterProducts(query, activeCategory),
    [query, activeCategory],
  );
  const visibleProducts = matchingProducts.slice(0, 8);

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
            Start with the part, the fault or the skill you want to develop.
          </p>
          <div className="hero-buttons">
            <Link to="/" hash="parts" className="button primary">
              Explore Parts <ArrowRight size={18} />
            </Link>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="button outline"
            >
              <MessageCircle size={17} /> WhatsApp Engineering
            </a>
          </div>
          <Link to="/" hash="parts" className="hero-explore">
            <span className="scroll-circle">
              <ChevronDown size={16} />
            </span>
            FIND YOUR NEXT COMPONENT
          </Link>
        </div>
      </section>

      <section id="parts" className="section parts-hub-section" aria-labelledby="parts-title">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">PARTS & PROCUREMENT</span>
              <h2 id="parts-title">
                Find the part.
                <br />
                <em>Start the order.</em>
              </h2>
            </div>
            <p>
              Search the supplied catalogue by product, brand or part number, then confirm your
              requirement directly on WhatsApp.
            </p>
          </div>

          <div className="parts-hub-controls">
            <label className="hub-search">
              <Search size={20} />
              <span className="sr-only">Search the product catalogue</span>
              <input
                aria-label="Search the product catalogue"
                value={query}
                maxLength={200}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, brands or part numbers…"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear product search"
                >
                  Clear
                </button>
              )}
            </label>
            <div className="hub-category-pills" aria-label="Filter products by category">
              <button
                type="button"
                className={!activeCategory ? "selected" : ""}
                onClick={() => setActiveCategory("")}
              >
                All parts <span>{products.length}</span>
              </button>
              {hubCategories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={activeCategory === category.id ? "selected" : ""}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="hub-results-line">
            <p>
              <strong>{matchingProducts.length}</strong> matching components
            </p>
            <Link
              to="/products"
              search={{
                ...(query.trim() ? { q: query.trim() } : {}),
                ...(activeCategory ? { category: activeCategory } : {}),
              }}
              className="text-link"
            >
              Open full catalogue <ArrowUpRight size={16} />
            </Link>
          </div>

          {visibleProducts.length ? (
            <div className="product-grid parts-hub-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state hub-empty">
              <Search size={30} />
              <h3>No matching components.</h3>
              <p>Try another name or part number, or send the requirement to our team.</p>
              <Link
                to="/contact"
                search={{ subject: "Help identifying a component" }}
                className="button primary"
              >
                Ask about a part <ArrowUpRight size={16} />
              </Link>
            </div>
          )}
          <div className="parts-hub-footer">
            <p>
              Showing {visibleProducts.length} of {matchingProducts.length} matching components.
              Prices are indicative placeholders; final price, availability and compatibility are
              confirmed before ordering.
            </p>
            {matchingProducts.length > visibleProducts.length && (
              <Link
                to="/products"
                search={{
                  ...(query.trim() ? { q: query.trim() } : {}),
                  ...(activeCategory ? { category: activeCategory } : {}),
                }}
                className="button light-outline"
              >
                View all {matchingProducts.length} components <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </section>

      <ServicesGrid />

      <section id="training" className="section training-home" aria-labelledby="training-title">
        <div className="container training-home-grid">
          <div>
            <span className="eyebrow gold">PRACTICAL TECHNICAL TRAINING</span>
            <h2 id="training-title">
              Understand the system.
              <br />
              <span>Develop the skill.</span>
            </h2>
            <p>
              Explore practical learning around generator systems, diesel engines, maintenance and
              structured troubleshooting. Course scope, dates and format are confirmed on enquiry.
            </p>
            <Link
              to="/contact"
              search={{ subject: "Technical training enquiry" }}
              className="button primary"
            >
              Enquire About Training <ArrowUpRight size={18} />
            </Link>
          </div>
          <ol className="training-topic-list">
            {trainingAreas.map((area, index) => (
              <li key={area}>
                <span className="numeric">0{index + 1}</span>
                <strong>{area}</strong>
                <ArrowUpRight size={17} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="section about-home" aria-labelledby="about-title">
        <div className="container about-home-panel">
          <div>
            <span className="eyebrow">ABOUT ATTESTAR</span>
            <h2 id="about-title">
              The part. The expertise.
              <br />
              <em>The understanding.</em>
            </h2>
          </div>
          <div className="about-home-copy">
            <p>
              Attestar brings generator components, electromechanical solutions and practical
              technical training into one connected approach. Every enquiry starts with your
              equipment, your requirement and a clear next step.
            </p>
            <div className="about-home-principles" aria-label="Our areas of focus">
              <span>Quality components</span>
              <span>Technical support</span>
              <span>Practical knowledge</span>
            </div>
            <Link to="/about" className="text-link">
              Read our engineering approach <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ContactExperience />
    </>
  );
}
