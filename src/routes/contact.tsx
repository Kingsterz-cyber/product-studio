import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import {
  ArrowUpRight,
  CheckCircle2,
  MessageSquare,
  Cog,
  Wrench,
  GraduationCap,
} from "lucide-react";
import { PageIntro } from "../components/page-intro";
import { pageHead } from "../lib/site";
import { contactSchema } from "../lib/contact-schema";
import { submitContact } from "../lib/contact.functions";
export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ subject: z.string().optional() }),
  head: () =>
    pageHead(
      "Contact & Quote Enquiries",
      "Tell us about your generator component, engineering service or technical training requirements.",
    ),
  component: Contact,
});
function Contact() {
  const { subject } = Route.useSearch();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: submit });
  return (
    <>
      <PageIntro
        eyebrow="LET'S FIND YOUR SOLUTION"
        title={
          <>
            A conversation today.
            <br />
            <span>A clearer way forward.</span>
          </>
        }
        description="Need a component, technical support or practical training? Tell us what you’re working on."
      />
      <div className="container contact-layout">
        <aside>
          <span className="eyebrow">YOUR NEXT CONNECTION</span>
          <h2>
            Start with
            <br />
            what you need.
          </h2>
          <p>
            Include your part number, generator model or technical question. The more context you
            share, the more useful the conversation.
          </p>
          <div className="contact-topics">
            <span>
              <Cog size={20} /> Generator components
            </span>
            <span>
              <Wrench size={20} /> Engineering services
            </span>
            <span>
              <GraduationCap size={21} /> Technical training
            </span>
          </div>
          <div className="contact-details-placeholder">
            <MessageSquare size={23} />
            <h3>Company contact details pending</h3>
            <p>
              Phone, email, location and business hours have not been supplied. Use the enquiry form
              to send your message.
            </p>
          </div>
        </aside>
        <div className="contact-form-panel">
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
              onSubmit={(e) => {
                e.preventDefault();
                if (mutation.isPending) return;
                const form = new FormData(e.currentTarget);
                const result = contactSchema.safeParse(Object.fromEntries(form));
                if (!result.success) {
                  const next: Record<string, string> = {};
                  for (const issue of result.error.issues)
                    next[String(issue.path[0])] = issue.message;
                  setErrors(next);
                  return;
                }
                setErrors({});
                mutation.mutate({ data: result.data });
              }}
            >
              <h2>How can we help?</h2>
              <p className="form-subtitle">Fields marked * are required.</p>
              <div className="form-grid">
                {[
                  {
                    name: "name",
                    label: "Full Name",
                    type: "text",
                    max: 100,
                    required: true,
                    auto: "name",
                  },
                  {
                    name: "email",
                    label: "Email Address",
                    type: "email",
                    max: 255,
                    required: true,
                    auto: "email",
                  },
                  {
                    name: "phone",
                    label: "Phone Number",
                    type: "tel",
                    max: 40,
                    required: false,
                    auto: "tel",
                  },
                  {
                    name: "subject",
                    label: "Subject",
                    type: "text",
                    max: 200,
                    required: true,
                    auto: "off",
                  },
                ].map((f) => (
                  <div className="form-field" key={f.name}>
                    <label htmlFor={f.name}>
                      {f.label}
                      {f.required ? " *" : ""}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      maxLength={f.max}
                      autoComplete={f.auto}
                      required={f.required}
                      defaultValue={f.name === "subject" ? (subject ?? "").slice(0, 200) : ""}
                      aria-invalid={!!errors[f.name]}
                      aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                    />
                    {errors[f.name] && (
                      <span className="field-error" id={`${f.name}-error`}>
                        {errors[f.name]}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div className="form-field">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={3000}
                  required
                  aria-invalid={!!errors["message"]}
                  aria-describedby={errors["message"] ? "message-error" : undefined}
                  placeholder="Tell us about your requirements…"
                />
                {errors["message"] && (
                  <span className="field-error" id="message-error">
                    {errors["message"]}
                  </span>
                )}
              </div>
              <div className="honeypot" aria-hidden="true">
                <label htmlFor="trap">Leave this field empty</label>
                <input id="trap" name="trap" tabIndex={-1} autoComplete="off" maxLength={200} />
              </div>
              {(mutation.isError || mutation.data?.ok === false) && (
                <p role="alert" className="form-error">
                  {mutation.data?.message ?? "Your enquiry could not be sent. Please try again."}
                </p>
              )}
              <p className="form-privacy">
                Your information is used to respond to this enquiry. Submissions are saved privately
                and a notification is sent to the project owner.
              </p>
              <button type="submit" className="button primary" disabled={mutation.isPending}>
                {mutation.isPending ? "Sending enquiry…" : "Send Enquiry"}
                <ArrowUpRight size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
