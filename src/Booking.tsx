import type { FormEvent } from "react";
import { phone, whatsapp } from "./content";

function localDate() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function openDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const value = (name: string) => String(fields.get(name) ?? "").trim();
  const message = [
    "Hi Robert! This is " + value("client") + ".",
    "Are you available for my event?",
    value("eventType"),
    value("date"),
    value("venue"),
    value("details"),
  ]
    .filter(Boolean)
    .join("\n");
  window.open(
    whatsapp + "?text=" + encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer",
  );
}

export default function Booking() {
  return (
    <section id="book" className="split">
      <div>
        <p className="tag">Bookings</p>
        <h2>
          What's your
          <br />
          <em>date?</em>
        </h2>
        <p>
          Send your event details to Robert on WhatsApp or call him directly.
        </p>
        <a className="line" href={phone}>
          Call (210) 621-7580 ↗
        </a>
      </div>
      <form
        onSubmit={openDraft}
        className="grid grid-cols-1 min-[761px]:grid-cols-2 gap-[18px]"
      >
        <label>
          Your name
          <input name="client" autoComplete="name" required pattern=".*\S.*" />
        </label>
        <label>
          Event type
          <select name="eventType" required>
            <option value="">Choose an event</option>
            <option>Private celebration</option>
            <option>Nightlife</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Event date
          <input type="date" name="date" min={localDate()} required />
        </label>
        <label>
          City or venue
          <input name="venue" required pattern=".*\S.*" />
        </label>
        <label className="col-span-full">
          Music requests or details (optional)
          <textarea name="details" rows={2} />
        </label>
        <button className="cta col-span-full">Continue to WhatsApp ↗</button>
        <small className="col-span-full">
          Review and send your message in WhatsApp. Robert will confirm
          availability.
        </small>
      </form>
    </section>
  );
}
