"use client";

import { useEffect, useState } from "react";
import { combos, EMAIL } from "@/lib/data";

const options = ["Not sure yet, please advise", ...Object.values(combos).map((c) => `${c.name} (${c.bedrooms} bedrooms)`)];

type Status = "idle" | "sending" | "sent" | "error";

export default function EnquiryForm() {
  const [choice, setChoice] = useState(options[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [fallback, setFallback] = useState("");

  useEffect(() => {
    const onChoose = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      const match = options.find((o) => o.startsWith(name + " ("));
      if (match) setChoice(match);
    };
    // Any link with data-choose="<villa or combination name>" preselects it.
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-choose]");
      if (el) onChoose(new CustomEvent("lovina:choose", { detail: el.getAttribute("data-choose") }));
    };
    window.addEventListener("lovina:choose", onChoose);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("lovina:choose", onChoose);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    data.villas = choice;

    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone / WhatsApp: ${data.phone || "-"}`,
      `Occasion: ${data.occasion}`,
      `Villas: ${choice}`,
      `Arrival: ${data.arrival || "-"}`,
      `Departure: ${data.departure || "-"}`,
      `Guests: ${data.guests || "-"}`,
      "",
      data.message || "",
    ].join("\n");
    setFallback(`mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${choice}`)}&body=${encodeURIComponent(body)}`);

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="form__done" role="status">
        <h3>Thank you</h3>
        <p>Your enquiry has reached us. We reply personally, normally within 24 hours.</p>
        <button type="button" className="btn btn--light" onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        <span>Name</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        <span>Phone / WhatsApp</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" />
      </label>
      <label>
        <span>Occasion</span>
        <select name="occasion" defaultValue="Holiday stay">
          <option>Holiday stay</option>
          <option>Wedding / celebration</option>
          <option>Retreat</option>
          <option>Business stay</option>
          <option>Partnership</option>
          <option>Other</option>
        </select>
      </label>
      <label className="form__wide">
        <span>Villas</span>
        <select name="villas" value={choice} onChange={(e) => setChoice(e.target.value)}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="form__third form__date">
        <span>Arrival</span>
        <input name="arrival" type="date" />
      </label>
      <label className="form__third form__date">
        <span>Departure</span>
        <input name="departure" type="date" />
      </label>
      <label className="form__third">
        <span>Guests</span>
        <input name="guests" type="number" min={1} max={38} inputMode="numeric" />
      </label>
      <label className="form__wide">
        <span>Message</span>
        <textarea name="message" rows={3} />
      </label>
      {/* Honeypot for bots, hidden from people and assistive tech */}
      <input className="form__trap" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__end">
        <button type="submit" className="btn btn--gold" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status === "error" ? (
          <p role="alert" className="form__error">
            We couldn&apos;t send it from here. <a href={fallback}>Send it by email instead</a> or write to {EMAIL}.
          </p>
        ) : (
          <p>We reply personally, normally within 24 hours.</p>
        )}
      </div>
    </form>
  );
}
