"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import * as m from "framer-motion/m";
import { useEffect, useRef, useState } from "react";
import AuditResult from "./audit-result";
import { track } from "@/lib/analytics";
import { BUDGETS, CHANNELS, COMPANY_SIZES, GOALS, TIMELINES, type Tier } from "@/lib/audit-options";
import { sendLead } from "@/lib/send-lead";

type Step = { name: string; question: string; hint?: string; optional?: boolean } & (
  | { kind: "text"; type?: string; inputMode?: "url"; autoComplete?: string; max: number; pattern?: string; patternHint?: string }
  | { kind: "long"; max: number }
  | { kind: "one" | "many"; options: readonly string[] }
  | { kind: "consent"; label: string }
);

const STEPS: Step[] = [
  { name: "companyName", question: "What is your company called?", kind: "text", autoComplete: "organization", max: 120 },
  { name: "website", question: "What is your website?", hint: "For example, yourcompany.com", kind: "text", inputMode: "url", autoComplete: "url", max: 300, pattern: "\\s*(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\\-]*[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,}([\\/?#:]\\S*)?\\s*", patternHint: "Enter a web address like yourcompany.com" },
  { name: "industry", question: "What industry are you in?", kind: "text", max: 120 },
  { name: "companySize", question: "How big is your company?", kind: "one", options: Object.keys(COMPANY_SIZES) },
  { name: "budget", question: "What is your monthly marketing budget?", hint: "A rough range is fine.", kind: "one", options: Object.keys(BUDGETS) },
  { name: "goal", question: "What is your main goal?", kind: "one", options: GOALS },
  { name: "channels", question: "Which channels do you use today?", hint: "Choose all that apply.", kind: "many", options: CHANNELS },
  { name: "challenge", question: "What is your biggest marketing challenge?", kind: "long", max: 1000 },
  { name: "timeline", question: "When would you like to start?", kind: "one", options: Object.keys(TIMELINES) },
  { name: "name", question: "What is your name?", kind: "text", autoComplete: "name", max: 120 },
  { name: "email", question: "What is your work email?", hint: "We will send your audit here.", kind: "text", type: "email", autoComplete: "email", max: 254 },
  { name: "phone", question: "What is your phone number?", hint: "Optional. Leave it blank to skip.", optional: true, kind: "text", type: "tel", autoComplete: "tel", max: 40, pattern: "[\\d\\s\\(\\)+.\\-]*", patternHint: "Use only numbers, spaces and + ( ) . -" },
  { name: "consent", question: "Can we follow up with you?", hint: "Optional. You will get your audit either way.", optional: true, kind: "consent", label: "Yes, BlueBerry Marketing can follow up with me by email and SMS. I can opt out at any time." },
];

type Answers = Record<string, string | string[] | boolean>;

export default function AuditFunnel({ goal }: { goal?: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ channels: [], phone: "", consent: false, ...(goal && { goal }) });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tier, setTier] = useState<Tier | null>(null);
  const [moved, setMoved] = useState(false);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const s = STEPS[step];
  const value = answers[s.name] ?? "";
  const last = step === STEPS.length - 1;

  // Move keyboard and screen reader users to each new question, but not on first load.
  useEffect(() => {
    if (!moved) return;
    const form = formRef.current;
    (form?.querySelector<HTMLElement>("input:checked") ?? form?.querySelector<HTMLElement>("input, textarea"))?.focus();
  }, [step, moved]);

  function answer(v: string | string[] | boolean) {
    setError("");
    setAnswers((a) => ({ ...a, [s.name]: v }));
  }

  function goTo(n: number) {
    setError("");
    setMoved(true);
    setStep(n);
  }

  function problem(): string {
    if (s.kind === "many") return (value as string[]).length ? "" : "Choose at least one option.";
    if (s.kind === "consent") return "";
    if (!s.optional && !String(value).trim()) return s.kind === "one" ? "Choose one option." : "Please fill this in to continue.";
    const input = formRef.current?.querySelector<HTMLInputElement>("input, textarea");
    if (s.kind === "text" && input && !input.validity.valid)
      return s.patternHint ?? "Enter an email address like name@company.com";
    return "";
  }

  async function next(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const issue = problem();
    if (issue) {
      setError(issue);
      formRef.current?.querySelector<HTMLElement>("input, textarea")?.focus();
      return;
    }
    if (!started.current) {
      started.current = true;
      track("audit_start");
    }
    if (!last) {
      track("audit_step_complete", { step: step + 1, step_name: s.name });
      return goTo(step + 1);
    }

    setBusy(true);
    const res = await sendLead({ form: "audit", ...answers });
    setBusy(false);
    if (res.ok && res.tier) {
      track("audit_step_complete", { step: step + 1, step_name: s.name });
      track("audit_submit", { lead_tier: res.tier });
      setTier(res.tier);
      return;
    }
    // If the server rejected one answer, take the visitor back to that question.
    const bad = STEPS.findIndex((x) => !res.ok && res.fields?.includes(x.name));
    if (bad >= 0) goTo(bad);
    setError(bad >= 0 ? "Please check this answer." : "We could not send your answers. They are still here, so please try again.");
  }

  if (tier) return <AuditResult tier={tier} name={String(answers.name).trim()} email={String(answers.email).trim()} />;

  const describedBy = [s.hint && "hint", error && "error"].filter(Boolean).join(" ") || undefined;
  const option = "flex cursor-pointer items-center gap-4 rounded-xl border-[1.5px] border-[#7787ad] bg-white px-5 py-3.5 text-lg transition-colors hover:border-blue has-checked:border-blue has-checked:bg-mist has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";
  const box = "size-5 shrink-0 accent-blue focus-visible:shadow-none focus-visible:outline-none";

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="wrap max-w-3xl py-10 md:py-16">
          <h1 className="font-display text-xl font-bold text-blue">Free Marketing Growth Audit</h1>
          <div className="mt-5 flex items-center gap-4">
            <div
              role="progressbar"
              aria-label="Audit progress"
              aria-valuemin={1}
              aria-valuemax={STEPS.length}
              aria-valuenow={step + 1}
              className="h-2 flex-1 overflow-hidden rounded-full bg-line"
            >
              <div className="h-full rounded-full bg-blue transition-[width] duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
            </div>
            <p className="text-base tabular-nums text-slate">
              {step + 1} of {STEPS.length}
            </p>
          </div>

          <form ref={formRef} onSubmit={next} noValidate className="mt-10 md:mt-14">
            <m.div key={step} initial={moved ? { opacity: 0, x: 20 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, ease: "easeOut" }}>
              <fieldset aria-describedby={describedBy}>
                <legend className="h2">
                  {s.kind === "text" || s.kind === "long" ? <label htmlFor={s.name}>{s.question}</label> : s.question}
                </legend>
                {s.hint && <p id="hint" className="mt-3 text-lg text-slate">{s.hint}</p>}

                <div className="mt-7">
                  {s.kind === "text" && (
                    <input
                      id={s.name}
                      name={s.name}
                      type={s.type ?? "text"}
                      inputMode={s.inputMode}
                      autoComplete={s.autoComplete}
                      pattern={s.pattern}
                      maxLength={s.max}
                      required={!s.optional}
                      value={String(value)}
                      onChange={(e) => answer(e.target.value)}
                      aria-invalid={!!error}
                      aria-describedby={describedBy}
                      className="field text-xl"
                    />
                  )}
                  {s.kind === "long" && (
                    <textarea
                      id={s.name}
                      name={s.name}
                      rows={5}
                      maxLength={s.max}
                      required
                      value={String(value)}
                      onChange={(e) => answer(e.target.value)}
                      aria-invalid={!!error}
                      aria-describedby={describedBy}
                      className="field text-lg"
                    />
                  )}
                  {(s.kind === "one" || s.kind === "many") && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {s.options.map((o) => {
                        const many = s.kind === "many";
                        const picked = many ? (value as string[]).includes(o) : value === o;
                        return (
                          <label key={o} className={option}>
                            <input
                              type={many ? "checkbox" : "radio"}
                              name={s.name}
                              value={o}
                              checked={picked}
                              onChange={() => answer(many ? toggle(value as string[], o) : o)}
                              className={box}
                            />
                            {o}
                          </label>
                        );
                      })}
                    </div>
                  )}
                  {s.kind === "consent" && (
                    <label className={`${option} items-start`}>
                      <input type="checkbox" name={s.name} checked={value === true} onChange={(e) => answer(e.target.checked)} className={`${box} mt-1`} />
                      {s.label}
                    </label>
                  )}
                </div>
              </fieldset>
            </m.div>

            <p id="error" role="alert" className="mt-4 min-h-7 font-semibold text-[#b3261e]">{error}</p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 0 || busy}
                className="rounded-full border-[1.5px] border-blue px-7 py-3.5 font-semibold text-blue transition-colors hover:bg-mist disabled:invisible"
              >
                Back
              </button>
              <button disabled={busy} className="rounded-full bg-blue px-9 py-3.5 font-semibold text-white transition-colors hover:bg-blue-deep">
                {busy ? "Sending" : last ? "Get my audit" : "Next"}
              </button>
            </div>
          </form>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

/** "None yet" and real channels cancel each other out. */
function toggle(list: string[], o: string) {
  if (list.includes(o)) return list.filter((x) => x !== o);
  return o === "None yet" ? [o] : [...list.filter((x) => x !== "None yet"), o];
}
