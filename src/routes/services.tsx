import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { ServicesGrid } from "../components/services-grid";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Electromechanical Services",
      "Discuss generator diagnostics, maintenance, electrical systems, alternator service and field troubleshooting with Attestar.",
    ),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="ENGINEERING IN ACTION"
        title={
          <>
            Technical support.
            <br />
            <span>One system at a time.</span>
          </>
        }
        description="Choose a service area and tell us about your equipment. Scope, suitability and scheduling are confirmed before work begins."
      />
      <ServicesGrid />
      <ClosingCTA />
    </>
  );
}
