"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { sendLead } from "@/lib/send-lead";

export default function ContactForm() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setState("busy");
    const res = await sendLead({ form: "contact", ...fields });
    if (res.ok) router.push("/thank-you");
    else setState("error");
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-lg border border-line bg-white p-6 shadow-[0_24px_60px_-34px_rgb(18_36_40/0.4)] sm:p-9">
      <div>
        <label htmlFor="c-name" className="mb-2 block font-semibold">Name</label>
        <input id="c-name" name="name" required maxLength={120} autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="c-email" className="mb-2 block font-semibold">Work email</label>
        <input id="c-email" name="email" type="email" required maxLength={254} autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-2 block font-semibold">Message</label>
        <textarea id="c-message" name="message" required maxLength={3000} rows={6} className="field" />
      </div>
      <p role="alert" className="font-semibold text-[#b3261e] empty:hidden">
        {state === "error" && "Your message did not go through. Check your details and try again."}
      </p>
      <button disabled={state === "busy"} className="btn btn-green justify-self-start">
        {state === "busy" ? "Sending" : "Send message"}
      </button>
    </form>
  );
}
