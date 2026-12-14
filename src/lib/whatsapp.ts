import type { Product } from "./catalog";

export const whatsappNumber = "250788527301";
export const whatsappDisplay = "+250 788 527 301";

export function formatRWF(amount: number) {
  return `${new Intl.NumberFormat("en-US").format(amount)} RWF`;
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsAppUrl = whatsappUrl(
  "Hello Attestar! I would like to discuss a generator component, service or training requirement.",
);

export function productWhatsAppUrl(product: Product) {
  const message = [
    "Hello Attestar! I would like to order:",
    "",
    `Product: ${product.name}`,
    `Part No: ${product.part || "To be confirmed"}`,
    `Indicative price: ${formatRWF(product.priceRWF)}`,
    "",
    "Please confirm availability, final price and compatibility.",
  ].join("\n");

  return whatsappUrl(message);
}
