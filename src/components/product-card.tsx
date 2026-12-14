import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { categoryName, type Product } from "../lib/catalog";
import { formatRWF, productWhatsAppUrl } from "../lib/whatsapp";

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
          {p.brand ? `${p.brand} · ` : ""}Specifications and compatibility confirmed before ordering.
        </p>
        <div className="product-purchase">
          <div className="product-price">
            <strong className="numeric">{formatRWF(p.priceRWF)}</strong>
            <span>Indicative price</span>
          </div>
          <a
            href={productWhatsAppUrl(p)}
            target="_blank"
            rel="noreferrer"
            className="button primary product-order"
            aria-label={`Order ${p.name} on WhatsApp`}
          >
            <MessageCircle size={17} /> Buy
          </a>
        </div>
      </div>
    </article>
  );
}
