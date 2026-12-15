import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ClosingCTA } from "../components/site-layout";
import { TrainingSection } from "../components/training-section";
import { pageHead } from "../lib/site";
export const Route = createFileRoute("/training")({
  head: () =>
    pageHead(
      "Practical Technical Training",
      "Explore generator systems, diesel engine principles, maintenance and troubleshooting training enquiries.",
    ),
  component: Training,
});
function Training() {
  return (
    <>
      <PageIntro
        eyebrow="KNOWLEDGE THAT POWERS PROGRESS"
        title={
          <>
            Understand the system.
            <br />
            <span>Develop the skill.</span>
          </>
        }
        description="Practical technical learning that connects equipment, engineering principles and real-world thinking."
      />
      <TrainingSection />
      <ClosingCTA />
    </>
  );
}
