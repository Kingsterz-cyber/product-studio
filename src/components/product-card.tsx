import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { categoryName, type Product } from "../lib/catalog";

export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="product-card">
      <Link
        to="/products/$id"
        params={{ id: p.id }}
        className="product-image"
        aria-label={`View ${p.name}`}
      >
        <img src={p.image} alt={p.name} width={400} height={320} loading="lazy" />
        <span className="product-badge">{categoryName(p.category)}</span>
        <span className="image-arrow">
          <ArrowUpRight size={17} />
        </span>
      </Link>
      <div className="product-info">
        <div className="product-title-row">
          <h3>
            <Link to="/products/$id" params={{ id: p.id }}>
              {p.name}
            </Link>
          </h3>
          {p.part && <span className="part-pill numeric">{p.part}</span>}
        </div>
        <p>
          {p.brand ? `${p.brand} · ` : ""}Generator component. Specifications and compatibility on
          enquiry.
        </p>
        <div className="product-meta">
          <span>{p.provisional ? "Provisional name" : "Catalogue listed"}</span>
          <Link to="/products/$id" params={{ id: p.id }}>
            Details <ArrowRight size={13} />
          </Link>
        </div>
        <Link
          to="/contact"
          search={{ subject: `Quote: ${p.name}${p.part ? ` (${p.part})` : ""}` }}
          className="button primary product-quote"
        >
          Request a Quote <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
