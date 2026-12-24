"use client";

import * as m from "motion/react-m";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import AuditResult from "./audit-result";
import Icon from "./icon";
import Stripes from "./stripes";
import { track } from "@/lib/analytics";
import { BUDGETS, CHANNELS, COMPANY_SIZES, GOALS, TIMELINES, type Tier } from "@/lib/audit-options";
import { sendLead } from "@/lib/send-lead";

type Field = { name: string; label: string; optional?: boolean; hint?: string; blank?: string } & (
  | { kind: "text"; type?: "email" | "tel"; inputMode?: "url"; autoComplete?: string; max: number; pattern?: string; invalid?: string }
  | { kind: "long"; max: number }
  | { kind: "one"; options: readonly string[] }
  | { kind: "many"; options: readonly string[] }
  | { kind: "consent" }
);

/** A step with one field uses the field's label as its heading, so it needs no title. */
type Step = { id: string; title?: string; fields: Field[] };

const STEPS: Step[] = [
  { id: "goal", fields: [{ name: "goal", label: "What is your main goal?", blank: "Pick the one that matters most right now.", kind: "one", options: GOALS }] },
  {
    id: "company",
    title: "Tell us about your company",
    fields: [
      { name: "companyName", label: "Company name", blank: "Please add your company name.", kind: "text", autoComplete: "organization", max: 120 },
      { name: "website", label: "Website", blank: "Please add your website.", hint: "For example, yourcompany.com", kind: "text", inputMode: "url", autoComplete: "url", max: 300, pattern: "\\s*(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\\-]*[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,}([\\/?#:]\\S*)?\\s*", invalid: "That does not look like a web address. Try yourcompany.com" },
    ],
  },
  {
    id: "business",
    title: "What kind of business is it?",
    fields: [
      { name: "industry", label: "Industry", blank: "A word or two is enough, like software or dental.", kind: "text", max: 120 },
      { name: "companySize", label: "Company size", blank: "Choose the closest size.", kind: "one", options: Object.keys(COMPANY_SIZES) },
    ],
  },
  {
    id: "budget_timeline",
    title: "Budget and timing",
    fields: [
      { name: "budget", label: "Monthly marketing budget", blank: "Choose a range. \"Not sure yet\" is fine.", kind: "one", options: Object.keys(BUDGETS) },
      { name: "timeline", label: "When would you like to start?", blank: "Choose a rough start time.", kind: "one", options: Object.keys(TIMELINES) },
    ],
  },
  { id: "channels", fields: [{ name: "channels", label: "Which channels do you use today?", blank: "Choose at least one, or \"None yet\".", hint: "Choose all that apply.", kind: "many", options: CHANNELS }] },
  { id: "challenge", fields: [{ name: "challenge", label: "What is your biggest marketing challenge?", blank: "One sentence is plenty.", kind: "long", max: 1000 }] },
  {
    id: "contact",
    title: "Where should we send your audit?",
    fields: [
      { name: "name", label: "Name", blank: "Tell us who to address the audit to.", kind: "text", autoComplete: "name", max: 120 },
      { name: "email", label: "Work email", blank: "We need an email address to send your audit to.", kind: "text", type: "email", autoComplete: "email", max: 254, invalid: "That email looks incomplete. Try name@company.com" },
      { name: "phone", label: "Phone (optional)", optional: true, kind: "text", type: "tel", autoComplete: "tel", max: 40, pattern: "[\\d\\s\\(\\)+.\\-]*", invalid: "Phone numbers can only have digits, spaces and + ( ) . -" },
      { name: "consent", label: "BlueBerry Marketing can follow up with me by email and SMS. I can opt out at any time. This is optional, and you will get your audit either way.", optional: true, kind: "consent" },
    ],
  },
];

type Value = string | string[] | boolean;
type Answers = Record<string, Value>;

const isBlank = (f: Field, answers: Answers) =>
  !f.optional && (f.kind === "many" ? !(answers[f.name] as string[]).length : !String(answers[f.name] ?? "").trim());

export default function AuditFunnel({ goal }: { goal?: string }) {
  const params = useSearchParams();
  const [answers, setAnswers] = useState<Answers>({ channels: [], phone: "", consent: false, ...(goal && { goal }) });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [passed, setPassed] = useState<Record<string, boolean>>({});
  const [sendError, setSendError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tier, setTier] = useState<Tier | null>(null);
  const started = useRef(false);
  const lastMove = useRef(-Infinity);
  const enterBeganInTextarea = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  // The step lives in the URL, so the browser's back and forward buttons move through the audit too.
  // Visitors who picked a goal on the homepage have answered step 1 and start on step 2.
  // After a reload the answers are gone, so never show a step past the first unanswered one.
  const wanted = (Number(params.get("step")) || (goal ? 2 : 1)) - 1;
  const firstOpen = STEPS.findIndex((x) => x.fields.some((f) => isBlank(f, answers)));
  const last = STEPS.length - 1;
  const step = Math.max(0, Math.min(wanted, firstOpen < 0 ? last : firstOpen, last));
  const s = STEPS[step];
  // Which way to slide: 1 forward, -1 back, 0 on first load.
  const [trail, setTrail] = useState({ step, direction: 0 });
  if (trail.step !== step) setTrail({ step, direction: step > trail.step ? 1 : -1 });
  const shownStep = useRef(step);

  // Move keyboard and screen reader users to each new step, but not on first load.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    lastMove.current = performance.now();
    const form = formRef.current;
    (form?.querySelector<HTMLElement>("[aria-invalid=true], input:checked") ?? form?.querySelector<HTMLElement>("input, textarea"))?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step]);

  /** Holding Enter on Back would otherwise go back, then act on the field that just received focus. */
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "Enter") return;
    if (!e.repeat) enterBeganInTextarea.current = e.target instanceof HTMLTextAreaElement;
    else if (!enterBeganInTextarea.current) e.preventDefault();
  }

  /** True for the second half of a double click, which would otherwise act on the step that just appeared. */
  const justMoved = () => performance.now() - lastMove.current < 250;

  function urlFor(value: number | "done") {
    const q = new URLSearchParams(params);
    q.set("step", String(value));
    return `/audit?${q}`;
  }

  function goTo(n: number, errs: Record<string, string> = {}) {
    setErrors(errs);
    setSendError("");
    window.history.pushState({ auditMoves: (window.history.state?.auditMoves ?? 0) + 1 }, "", urlFor(n + 1));
  }

  function back() {
    if (justMoved()) return;
    lastMove.current = performance.now();
    setErrors({});
    setSendError("");
    // Reuse the browser's history when the previous step is in it. It is not when the visitor started on step 2.
    if (window.history.state?.auditMoves) window.history.back();
    else window.history.replaceState(null, "", urlFor(step));
  }

  function answer(name: string, v: Value) {
    setErrors((e) => ({ ...e, [name]: "" }));
    setPassed((p) => ({ ...p, [name]: false }));
    setAnswers((a) => ({ ...a, [name]: v }));
  }

  /** Checks a text field when the visitor leaves it. Empty ones wait until Next, so nobody is nagged early. */
  function check(f: Field, input: HTMLInputElement | HTMLTextAreaElement) {
    if (!input.value.trim()) return;
    const ok = input.validity.valid;
    setPassed((p) => ({ ...p, [f.name]: ok }));
    setErrors((e) => ({ ...e, [f.name]: ok ? "" : ((f.kind === "text" && f.invalid) || "Please check this.") }));
  }

  function problem(f: Field): string {
    if (f.kind === "consent") return "";
    if (isBlank(f, answers)) return f.blank ?? "Please fill this in.";
    const input = formRef.current?.elements.namedItem(f.name);
    if (f.kind === "text" && input instanceof HTMLInputElement && !input.validity.valid) return f.invalid ?? "Please check this.";
    return "";
  }

  async function next(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || justMoved()) return;
    const found = Object.fromEntries(s.fields.map((f) => [f.name, problem(f)]));
    const firstBad = s.fields.find((f) => found[f.name]);
    setErrors(found);
    setSendError("");
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad.name}"]`)?.focus();
      return;
    }

    if (!started.current) {
      started.current = true;
      track("audit_start");
      if (goal) track("audit_step_complete", { step: 1, step_name: STEPS[0].id });
    }
    if (step < last) {
      track("audit_step_complete", { step: step + 1, step_name: s.id });
      return goTo(step + 1);
    }

    setBusy(true);
    const res = await sendLead({ form: "audit", ...answers });
    setBusy(false);
    if (res.ok && res.tier) {
      track("audit_step_complete", { step: step + 1, step_name: s.id });
      track("audit_submit", { lead_tier: res.tier });
      setTier(res.tier);
      // Fresh state object on purpose: Next.js ignores updates that carry its own state back.
      window.history.replaceState({ auditMoves: window.history.state?.auditMoves }, "", urlFor("done"));
      return;
    }
    // If the server rejected an answer, take the visitor back to that step.
    const rejected = res.ok ? [] : (res.fields ?? []);
    const bad = STEPS.findIndex((x) => x.fields.some((f) => rejected.includes(f.name)));
    if (bad >= 0) goTo(bad, Object.fromEntries(rejected.map((n) => [n, "Please check this answer."])));
    else setSendError("We could not send your answers. They are still here, so please try again.");
  }

  if (tier && params.get("step") === "done") return <AuditResult tier={tier} name={String(answers.name).trim()} email={String(answers.email).trim()} />;

  return (
    <section className="relative isolate -mt-18 pb-20 lg:pb-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-[30rem]"><Stripes fade="white" light="[--light:16rem]" /></div>
      <div className="wrap max-w-3xl pt-26 md:pt-32">
        <h1 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">Free Marketing Growth Audit</h1>
        <div className="mt-4 flex items-center gap-5 text-white">
          <div
            role="progressbar"
            aria-label="Audit progress"
            aria-valuemin={1}
            aria-valuemax={STEPS.length}
            aria-valuenow={step + 1}
            aria-valuetext={`Step ${step + 1} of ${STEPS.length}`}
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/20"
          >
            <div className="h-full origin-left rounded-full bg-mint-deep shadow-[0_0_18px_rgb(169_220_198/0.8)] transition-transform duration-700 ease-out-soft" style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} />
          </div>
          <p className="font-semibold tabular-nums">Step {step + 1} of {STEPS.length}</p>
        </div>

        <form ref={formRef} onSubmit={next} onKeyDown={onKeyDown} noValidate className="card mt-7 overflow-hidden p-5 sm:p-10">
          <m.div
            key={s.id}
            role="group"
            aria-labelledby={s.title && "step-title"}
            initial={trail.direction ? { opacity: 0, x: trail.direction * 56 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-4"
          >
            {s.title && <h2 id="step-title" className="h2 mb-3">{s.title}</h2>}
            {s.fields.map((f) => (
              <FieldInput key={f.name} field={f} solo={!s.title} value={answers[f.name] ?? ""} error={errors[f.name]} passed={passed[f.name]} onChange={(v) => answer(f.name, v)} onLeave={(input) => check(f, input)} />
            ))}
          </m.div>

          <p role="alert" className="mt-3 font-semibold text-error empty:hidden">{sendError}</p>

          <div className="mt-5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={back}
              disabled={step === 0 || busy}
              className="btn text-green hover:bg-mint disabled:invisible max-sm:px-4"
            >
              <Icon name="back" className="size-5" /> Back
            </button>
            <button disabled={busy} className="btn lift btn-green group min-w-36">
              {busy ? "Sending" : step === last ? "Get my audit" : "Next"}
              {!busy && <Icon name="arrow" className="size-5 transition-transform duration-300 group-hover:translate-x-1" />}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

type InputProps = {
  field: Field;
  solo: boolean;
  value: Value;
  error?: string;
  passed?: boolean;
  onChange: (v: Value) => void;
  onLeave: (input: HTMLInputElement | HTMLTextAreaElement) => void;
};

function FieldInput({ field: f, solo, value, error, passed, onChange, onLeave }: InputProps) {
  const heading = solo ? "h2" : "text-lg font-bold tracking-tight";
  const describedBy = [f.hint && `${f.name}-hint`, error && `${f.name}-error`].filter(Boolean).join(" ") || undefined;
  const shared = { id: f.name, name: f.name, "aria-invalid": !!error, "aria-describedby": describedBy };
  const hint = f.hint && <p id={`${f.name}-hint`} className={solo ? "lede mt-2" : ""}>{f.hint}</p>;
  // The space is always reserved, so a message never moves the buttons as someone reaches for them.
  const message = <p id={`${f.name}-error`} role="alert" className="mt-1.5 min-h-7 font-semibold text-error">{error}</p>;
  const option =
    "flex cursor-pointer items-center lift min-h-13 gap-3 rounded-xl border-[1.5px] border-edge bg-white px-4 py-2.5 font-semibold hover:border-green hover:bg-mint has-checked:border-green has-checked:bg-mint has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-teal";
  const box = "size-5 shrink-0 accent-green focus-visible:shadow-none focus-visible:outline-none";

  if (f.kind === "consent")
    return (
      <label className={`${option} items-start leading-normal`}>
        <input {...shared} type="checkbox" checked={value === true} onChange={(e) => onChange(e.target.checked)} className={`${box} mt-1`} />
        {f.label}
      </label>
    );

  if (f.kind === "one" || f.kind === "many") {
    const many = f.kind === "many";
    return (
      <fieldset aria-describedby={describedBy}>
        <legend className={heading}>{f.label}</legend>
        {hint}
        <div className={`grid gap-2.5 sm:grid-cols-2 ${solo ? "mt-6" : "mt-2.5"}`}>
          {f.options.map((o) => (
            <label key={o} className={option}>
              <input
                type={many ? "checkbox" : "radio"}
                name={f.name}
                value={o}
                checked={many ? (value as string[]).includes(o) : value === o}
                onChange={() => onChange(many ? toggle(value as string[], o) : o)}
                className={box}
              />
              {o}
            </label>
          ))}
        </div>
        {message}
      </fieldset>
    );
  }

  return (
    <div>
      <label htmlFor={f.name} className={`${heading} block`}>{f.label}</label>
      {hint}
      <div className={`relative ${solo ? "mt-6" : "mt-2"}`}>
        {f.kind === "long" ? (
          <textarea {...shared} rows={5} maxLength={f.max} required value={String(value)} onChange={(e) => onChange(e.target.value)} onBlur={(e) => onLeave(e.target)} className="field" />
        ) : (
          <input
            {...shared}
            type={f.type ?? "text"}
            inputMode={f.inputMode}
            autoComplete={f.autoComplete}
            pattern={f.pattern}
            maxLength={f.max}
            required={!f.optional}
            value={String(value)}
            onChange={(e) => onChange(e.target.value)}
            onBlur={(e) => onLeave(e.target)}
            className="field pr-13"
          />
        )}
        {passed && f.kind === "text" && (
          <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-bright [animation:pop_0.45s_var(--ease-spring)_both]">
            <Icon name="check" />
          </span>
        )}
      </div>
      {message}
    </div>
  );
}

/** "None yet" and real channels cancel each other out. */
function toggle(list: string[], o: string) {
  if (list.includes(o)) return list.filter((x) => x !== o);
  return o === "None yet" ? [o] : [...list.filter((x) => x !== "None yet"), o];
}
