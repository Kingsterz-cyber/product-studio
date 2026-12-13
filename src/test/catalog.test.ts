import { describe, it, expect } from "vitest";
import { products, filterProducts, categories } from "../lib/catalog";
import { contactSchema } from "../lib/contact-schema";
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
