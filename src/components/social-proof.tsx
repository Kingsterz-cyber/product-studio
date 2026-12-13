import { ArrowUpRight, BookOpen, Cog, MessageSquare, Wrench } from "lucide-react";
import { Link } from "@tanstack/react-router";

const notes = [
  {
    icon: Cog,
    label: "COMPONENT NOTES",
    title: "A part number is a useful place to start.",
    text: "Share the identifier, equipment model and a clear photo to make the component conversation more specific.",
  },
  {
    icon: Wrench,
    label: "MAINTENANCE NOTES",
    title: "Describe the symptom before choosing the fix.",
    text: "What changed, when it happens and what you can observe all help frame a more useful technical discussion.",
  },
  {
    icon: BookOpen,
    label: "TRAINING NOTES",
    title: "Understanding the system comes first.",
    text: "Practical learning connects components, operating principles and a structured approach to troubleshooting.",
  },
  {
    icon: MessageSquare,
    label: "ENQUIRY NOTES",
    title: "Context turns a question into a next step.",
    text: "Tell us what you are working on, what you need and any constraints the conversation should consider.",
  },
];

export function SocialProof() {
  return (
    <section className="social-proof-section section" aria-labelledby="field-notes-title">
      <div className="container social-proof-layout">
        <div className="pull-quote">
          <span className="eyebrow gold">ATTESTAR FIELD NOTES</span>
          <blockquote id="field-notes-title">
            “The right component starts with the <em>right questions.</em>”
          </blockquote>
          <p>
            Practical notes from our engineering approach—not customer testimonials. Verified
            customer stories can be added when supplied.
          </p>
          <Link to="/" hash="contact" className="text-link">
            Start a technical conversation <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="social-post-grid">
          {notes.map((note, index) => (
            <article className="social-post-card" key={note.title}>
              <div className="social-post-topline">
                <span className="social-post-icon">
                  <note.icon size={18} strokeWidth={1.5} />
                </span>
                <span className="numeric">0{index + 1}</span>
              </div>
              <span className="eyebrow">{note.label}</span>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
              <span className="social-post-signature">Attestar · Engineering editorial</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
