import type { FormEvent } from "react";
import { phone, whatsapp } from "./content";
import { translations, type Language } from "./i18n";

function localDate() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function openDraft(event: FormEvent<HTMLFormElement>, language: Language) {
  event.preventDefault();
  const copy = translations[language].booking;
  const fields = new FormData(event.currentTarget);
  const value = (name: string) => String(fields.get(name) ?? "").trim();
  const eventType = value("eventType") as keyof typeof copy.eventTypes;
  const message = [
    copy.greeting + " " + value("client") + ".",
    copy.message,
    copy.eventTypes[eventType],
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

export default function Booking({ language }: { language: Language }) {
  const copy = translations[language].booking;
  return (
    <section id="book" className="split">
      <div>
        <p className="tag">{copy.tag}</p>
        <h2>
          {copy.heading}
          <br />
          <em>{copy.emphasis}</em>
        </h2>
        <p>{copy.intro}</p>
        <a className="line" href={phone}>
          {copy.call} (210) 621-7580 ↗
        </a>
      </div>
      <form
        onSubmit={(event) => openDraft(event, language)}
        className="grid grid-cols-1 min-[761px]:grid-cols-2 gap-[18px]"
      >
        <label>
          {copy.name}
          <input name="client" autoComplete="name" required pattern=".*\S.*" />
        </label>
        <label>
          {copy.eventType}
          <select name="eventType" required>
            <option value="">{copy.chooseEvent}</option>
            {Object.entries(copy.eventTypes).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {copy.date}
          <input type="date" name="date" min={localDate()} required />
        </label>
        <label>
          {copy.venue}
          <input name="venue" required pattern=".*\S.*" />
        </label>
        <label className="col-span-full">
          {copy.details}
          <textarea name="details" rows={2} />
        </label>
        <button className="cta col-span-full">{copy.submit} ↗</button>
        <small className="col-span-full">{copy.confirmation}</small>
      </form>
    </section>
  );
}
