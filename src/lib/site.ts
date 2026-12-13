export const companyName = "Powerline";
export const companyDescriptor = "ENGINEERING";
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | ${companyName} Engineering` },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export const services = [
  {
    title: "Generator Maintenance",
    description:
      "Planned inspections and preventive maintenance for diesel engines, alternators and supporting systems.",
    points: ["Routine system inspections", "Filter and fluid servicing", "Maintenance planning"],
  },
  {
    title: "Generator Repair",
    description:
      "Focused mechanical and electrical repair support, starting with a clear understanding of the fault.",
    points: [
      "Mechanical fault assessment",
      "Component repair and replacement",
      "Post-repair system checks",
    ],
  },
  {
    title: "Electromechanical Services",
    description:
      "Support for the electrical and mechanical systems that work together to generate dependable power.",
    points: [
      "Alternator and motor support",
      "Control and protection systems",
      "Electrical system assessment",
    ],
  },
  {
    title: "Diagnostics & Technical Support",
    description:
      "Methodical fault finding to identify the next practical step for your power system.",
    points: ["System troubleshooting", "Performance investigation", "Technical guidance"],
  },
];
export const trainingAreas = [
  "Generator Fundamentals",
  "Diesel Engine Systems",
  "Electrical Generator Systems",
  "Generator Maintenance",
  "Troubleshooting Fundamentals",
];
