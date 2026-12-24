"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { track } from "@/lib/analytics";
import { sendLead } from "@/lib/send-lead";

export default function NewsletterForm({ defaultEmail = "" }: { defaultEmail?: string }) {
  const id = useId();
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("busy");
    const res = await sendLead({ form: "newsletter", email });
    if (!res.ok) return setState("error");
    track("newsletter_signup");
    router.push("/thank-you");
  }

  return (
    <form onSubmit={submit} className="max-w-md">
      <label htmlFor={id} className="mb-2 block font-semibold">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id={id} name="email" type="email" required maxLength={254} autoComplete="email" defaultValue={defaultEmail} className="field" />
        <button disabled={state === "busy"} className="rounded-full bg-lime px-6 py-3 font-semibold text-ink transition-colors hover:bg-white">
          {state === "busy" ? "Sending" : "Subscribe"}
        </button>
      </div>
      <p role="alert" className="mt-2">
        {state === "error" && "That did not go through. Check the address and try again."}
      </p>
    </form>
  );
}
