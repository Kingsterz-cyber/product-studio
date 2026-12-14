import { describe, it, expect } from "vitest";
import { products, filterProducts, categories } from "../lib/catalog";
import { contactSchema } from "../lib/contact-schema";
import { formatRWF, productWhatsAppUrl, whatsappNumber } from "../lib/whatsapp";
describe("Supplied product search", () => {
  it("finds the supplied Donaldson part number", () => {
    expect(filterProducts("P555095").map((p) => p.part)).toEqual(["P555095"]);
  });
  it("searches product names and categories together", () => {
    expect(filterProducts("engine piston").map((p) => p.part)).toEqual(["1G486-21777"]);
  });
  it("combines category and brand filters", () => {
    const results = filterProducts("", "electrical", "Hager");
    expect(results).toHaveLength(1);
    expect(results[0]?.part).toBe("CDA240J");
  });
  it("returns no unrelated results for an unknown part", () => {
    expect(filterProducts("NOT-A-REAL-PART")).toEqual([]);
  });
  it("has all supplied products and no invented cooling inventory", () => {
    expect(products).toHaveLength(31);
    expect(categories).toHaveLength(8);
    expect(filterProducts("", "cooling")).toEqual([]);
  });
});
describe("Indicative WhatsApp ordering", () => {
  it("uses the confirmed Attestar WhatsApp recipient", () => {
    expect(whatsappNumber).toBe("250788527301");
  });
  it("formats the Donaldson indicative price in RWF", () => {
    expect(products[0]?.priceRWF).toBe(45000);
    expect(formatRWF(products[0]?.priceRWF ?? 0)).toBe("45,000 RWF");
  });
  it("includes the product, part number and indicative price in the order message", () => {
    const product = products[0];
    expect(product).toBeDefined();
    if (!product) return;
    const url = new URL(productWhatsAppUrl(product));
    expect(url.origin + url.pathname).toBe("https://wa.me/250788527301");
    const message = url.searchParams.get("text") ?? "";
    expect(message).toContain("Product: Donaldson Fuel Filter");
    expect(message).toContain("Part No: P555095");
    expect(message).toContain("Indicative price: 45,000 RWF");
    expect(message).toContain("Please confirm availability, final price and compatibility.");
  });
});

describe("Enquiry validation", () => {
  const valid = {
    name: "Test Customer",
    email: "customer@example.com",
    phone: "",
    subject: "Generator component enquiry",
    message: "Please help identify a filter.",
    trap: "",
  };
  it("accepts a valid enquiry with an optional phone number", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("requires a full name", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
  });
  it("requires a valid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("requires a subject", () => {
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
  });
  it("requires a message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });
  it("rejects an invalid optional phone number", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "not-phone" }).success).toBe(false);
  });
  it("rejects messages beyond 3000 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(3001) }).success).toBe(false);
  });
});
