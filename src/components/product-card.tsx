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
        <span className="image-arrow">
          <ArrowUpRight size={18} />
        </span>
      </Link>
      <div className="product-info">
        <span className="product-category">{categoryName(p.category)}</span>
        <h3>
          <Link to="/products/$id" params={{ id: p.id }}>
            {p.name}
          </Link>
        </h3>
        <p>{p.part ? `PART NO. ${p.part}` : p.brand || "Specifications on enquiry"}</p>
        <div className="product-actions">
          <Link to="/products/$id" params={{ id: p.id }}>
            View Details <ArrowRight size={14} />
          </Link>
          <Link
            to="/contact"
            search={{ subject: `Quote: ${p.name}${p.part ? ` (${p.part})` : ""}` }}
            aria-label={`Request quote for ${p.name}`}
          >
            <ArrowUpRight size={17} />
            <span className="sr-only">Request a Quote</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
