import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Cog,
  GraduationCap,
  MessageSquare,
  Search,
  Wrench,
} from "lucide-react";
import { contactSchema } from "../lib/contact-schema";
import { submitContact } from "../lib/contact.functions";

const topics = [
  {
    name: "Component quote",
    icon: Cog,
    title: "Find the right component.",
    text: "Share a part number, brand, product name or equipment model for a component enquiry.",
    prompt: "Include the part number and equipment model if you know them.",
  },
  {
    name: "Part identification",
    icon: Search,
    title: "Identify an unknown part.",
    text: "Describe the component and where it sits in your system. The form saves your written enquiry.",
    prompt: "Describe the part, its markings and the equipment it belongs to.",
  },
  {
    name: "Maintenance & repair",
    icon: Wrench,
    title: "Discuss maintenance or repair.",
    text: "Tell us about the equipment, its current condition and the support you are looking for.",
    prompt: "Include the generator model, symptoms and recent maintenance history.",
  },
  {
    name: "Diagnostics",
    icon: Activity,
    title: "Start with the symptoms.",
    text: "Outline what changed, when the issue occurs and any warnings or observations.",
    prompt: "Describe when the fault occurs and anything you have already checked.",
  },
  {
    name: "Technical training",
    icon: GraduationCap,
    title: "Shape a training conversation.",
    text: "Tell us your current experience, learning goals and the systems you want to understand.",
    prompt: "Include your experience level, preferred subjects and learning goals.",
  },
  {
    name: "General enquiry",
    icon: MessageSquare,
    title: "Tell us what you need.",
    text: "Start with the wider question. Your enquiry will be saved privately for the project owner.",
    prompt: "Share the context and the outcome you are looking for.",
  },
] as const;

export function SupportOptions({ onSelect }: { onSelect: (topic: string) => void }) {
  return (
    <section className="support-section section" aria-labelledby="support-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CHOOSE YOUR STARTING POINT</span>
            <h2 id="support-title">
              Six ways to start
              <br />
              the right conversation.
            </h2>
          </div>
          <p>Select a support option to route your enquiry and prepare the form.</p>
        </div>
        <div className="support-grid">
          {topics.map((topic, index) => (
            <button
              type="button"
              className="support-card"
              key={topic.name}
              onClick={() => onSelect(topic.name)}
            >
              <span className="support-card-topline">
                <span className="support-icon">
                  <topic.icon size={22} strokeWidth={1.5} />
                </span>
                <span className="numeric">0{index + 1}</span>
              </span>
              <h3>{topic.name}</h3>
              <p>{topic.text}</p>
              <span className="support-action">
                Start enquiry <ArrowDown size={15} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactExperience({
  initialSubject = "General enquiry",
  showSupport = false,
}: {
  initialSubject?: string;
  showSupport?: boolean;
}) {
  const [subject, setSubject] = useState(initialSubject || "General enquiry");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submit });
  const activeTopic = useMemo(() => {
    const normalized = subject.toLowerCase();
    return (
      topics.find((topic) => normalized.includes(topic.name.toLowerCase())) ??
      (normalized.includes("quote")
        ? topics[0]
        : normalized.includes("training")
          ? topics[4]
          : normalized.includes("service") || normalized.includes("repair")
            ? topics[2]
            : topics[5])
    );
  }, [subject]);

  const selectTopic = (topic: string) => {
    setSubject(topic);
    window.setTimeout(() => {
      document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  return (
    <>
      {showSupport && <SupportOptions onSelect={selectTopic} />}
      <section id="contact" className="contact13-section section" aria-labelledby="contact-form-title">
        <div className="container contact13-layout">
          <div className="contact-form-panel contact13-panel" id="enquiry-form">
            {mutation.data?.ok ? (
              <div role="status" className="success-state">
                <CheckCircle2 size={45} />
                <h2>Enquiry received.</h2>
                <p>{mutation.data.message}</p>
                <button className="button light-outline" onClick={() => mutation.reset()}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  if (mutation.isPending) return;
                  const form = new FormData(event.currentTarget);
                  const result = contactSchema.safeParse(Object.fromEntries(form));
                  if (!result.success) {
                    const next: Record<string, string> = {};
                    for (const issue of result.error.issues) {
                      next[String(issue.path[0])] = issue.message;
                    }
                    setErrors(next);
                    return;
                  }
                  setErrors({});
                  mutation.mutate({ data: result.data });
                }}
              >
                <span className="eyebrow">TOPIC-ROUTED ENQUIRY</span>
                <h2 id="contact-form-title">How can we help?</h2>
                <p className="form-subtitle">Choose a topic, then tell us what you’re working on.</p>
                <div className="topic-picker" aria-label="Enquiry topic">
                  {topics.map((topic) => (
                    <button
                      type="button"
                      key={topic.name}
                      className={subject === topic.name ? "selected" : ""}
                      onClick={() => setSubject(topic.name)}
                    >
                      <topic.icon size={15} /> {topic.name}
                    </button>
                  ))}
                </div>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      maxLength={100}
                      autoComplete="name"
                      required
                      aria-invalid={!!errors["name"]}
                      aria-describedby={errors["name"] ? "contact-name-error" : undefined}
                    />
                    {errors["name"] && (
                      <span className="field-error" id="contact-name-error">
                        {errors["name"]}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      maxLength={255}
                      autoComplete="email"
                      required
                      aria-invalid={!!errors["email"]}
                      aria-describedby={errors["email"] ? "contact-email-error" : undefined}
                    />
                    {errors["email"] && (
                      <span className="field-error" id="contact-email-error">
                        {errors["email"]}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      maxLength={40}
                      autoComplete="tel"
                      aria-invalid={!!errors["phone"]}
                      aria-describedby={errors["phone"] ? "contact-phone-error" : undefined}
                    />
                    {errors["phone"] && (
                      <span className="field-error" id="contact-phone-error">
                        {errors["phone"]}
                      </span>
                    )}
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-subject">Subject *</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      maxLength={200}
                      required
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      aria-invalid={!!errors["subject"]}
                      aria-describedby={errors["subject"] ? "contact-subject-error" : undefined}
                    />
                    {errors["subject"] && (
                      <span className="field-error" id="contact-subject-error">
                        {errors["subject"]}
                      </span>
                    )}
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={3000}
                    required
                    placeholder={activeTopic.prompt}
                    aria-invalid={!!errors["message"]}
                    aria-describedby={errors["message"] ? "contact-message-error" : undefined}
                  />
                  {errors["message"] && (
                    <span className="field-error" id="contact-message-error">
                      {errors["message"]}
                    </span>
                  )}
                </div>
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="contact-trap">Leave this field empty</label>
                  <input
                    id="contact-trap"
                    name="trap"
                    tabIndex={-1}
                    autoComplete="off"
                    maxLength={200}
                  />
                </div>
                {(mutation.isError || mutation.data?.ok === false) && (
                  <p role="alert" className="form-error">
                    {mutation.data?.message ?? "Your enquiry could not be sent. Please try again."}
                  </p>
                )}
                <p className="form-privacy">
                  Your information is used to respond to this enquiry. Submissions are saved
                  privately and a notification is sent to the project owner.
                </p>
                <button type="submit" className="button primary" disabled={mutation.isPending}>
                  {mutation.isPending ? "Sending enquiry…" : "Send Enquiry"}
                  <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </div>
          <aside className="responder-card" aria-live="polite">
            <span className="responder-status">
              <span /> ENQUIRY DESK
            </span>
            <span className="responder-icon">
              <activeTopic.icon size={30} strokeWidth={1.35} />
            </span>
            <span className="eyebrow gold">{activeTopic.name}</span>
            <h3>{activeTopic.title}</h3>
            <p>{activeTopic.text}</p>
            <div className="responder-prompt">
              <MessageSquare size={18} />
              <span>{activeTopic.prompt}</span>
            </div>
            <small>
              Contact details and response commitments have not been supplied. No response time is
              promised here.
            </small>
          </aside>
        </div>
      </section>
    </>
  );
}
