"use client";

import { FormEvent, useState } from "react";

type SubmitState = { kind: "idle" | "sending" | "success" | "error"; message: string };

export function AppointmentForm() {
  const [state, setState] = useState<SubmitState>({ kind: "idle", message: "" });
  const [platform, setPlatform] = useState("Google Meet");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending", message: "Sending your request…" });

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your request could not be sent. Please email me instead.");
      form.reset();
      setPlatform("Google Meet");
      setState({ kind: "success", message: "Thanks — your meeting request has been sent. I’ll follow up by email to confirm." });
    } catch (error) {
      setState({
        kind: "error",
        message: error instanceof Error ? error.message : "Your request could not be sent. Please email me instead.",
      });
    }
  }

  return (
    <form className="appointment-form glass-panel" onSubmit={handleSubmit}>
      <div className="form-intro">
        <span className="form-step">01 — MEETING REQUEST</span>
        <h3>Tell me what you have in mind.</h3>
        <p>Share your role, organization, topic, and preferred time. I’ll review it and confirm by email.</p>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Your name <b>*</b></span>
          <input name="name" autoComplete="name" placeholder="Full name" required maxLength={100} />
        </label>
        <label className="field">
          <span>Work email <b>*</b></span>
          <input name="email" autoComplete="email" type="email" placeholder="you@company.com" required maxLength={160} />
        </label>
        <label className="field">
          <span>Organization <b>*</b></span>
          <input name="organization" autoComplete="organization" placeholder="Company or institution" required maxLength={120} />
        </label>
        <label className="field">
          <span>Your role</span>
          <input name="role" autoComplete="organization-title" placeholder="Recruiter, founder, engineer…" maxLength={120} />
        </label>
        <label className="field field--wide">
          <span>What would you like to discuss? <b>*</b></span>
          <select name="purpose" required defaultValue="">
            <option value="" disabled>Select a topic</option>
            <option>Freelance project</option>
            <option>Internship opportunity</option>
            <option>Full-time opportunity</option>
            <option>Technical collaboration</option>
            <option>Networking conversation</option>
            <option>Other</option>
          </select>
        </label>
        <label className="field field--wide">
          <span>Project, role, or opportunity details <b>*</b></span>
          <textarea name="details" placeholder="What are you building or hiring for? What would you like to learn about my work?" required rows={4} maxLength={4000} />
        </label>
        <label className="field">
          <span>Meeting platform <b>*</b></span>
          <select name="platform" value={platform} onChange={(event) => setPlatform(event.target.value)} required>
            <option>Google Meet</option>
            <option>Microsoft Teams</option>
            <option>Zoom</option>
            <option>Slack</option>
            <option>Other</option>
          </select>
        </label>
        {platform === "Other" && (
          <label className="field">
            <span>Which platform? <b>*</b></span>
            <input name="otherPlatform" placeholder="Tell me where to meet" required maxLength={100} />
          </label>
        )}
        <label className="field">
          <span>Preferred date <b>*</b></span>
          <input name="date" type="date" required />
        </label>
        <label className="field">
          <span>Preferred time <b>*</b></span>
          <input name="time" type="time" required />
        </label>
        <label className="field">
          <span>Time zone <b>*</b></span>
          <input name="timezone" defaultValue="Asia/Kolkata (IST)" required maxLength={80} />
        </label>
        <label className="field">
          <span>Meeting length</span>
          <select name="duration" defaultValue="30 minutes">
            <option>15 minutes</option>
            <option>30 minutes</option>
            <option>45 minutes</option>
            <option>60 minutes</option>
          </select>
        </label>
        <label className="field field--wide">
          <span>Profile, company, or meeting link</span>
          <input name="referenceUrl" type="url" placeholder="https://… (optional)" maxLength={500} />
        </label>
      </div>

      <label className="honeypot" aria-hidden="true">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="form-submit-row">
        <p>Your details are used only to respond to this request.</p>
        <button className="button button--gold" type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Request a meeting"}<span aria-hidden="true">↗</span>
        </button>
      </div>
      {state.message && <p className={`form-status form-status--${state.kind}`} role="status">{state.message}</p>}
      <p className="form-fallback">If the form is unavailable, write to <a href="mailto:akhilkumaryadav55@gmail.com">akhilkumaryadav55@gmail.com</a>.</p>
    </form>
  );
}
