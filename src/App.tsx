import { useEffect, useState } from "react";
import { inView } from "motion";
import Player from "./Player";
import Gallery from "./Gallery";
import Booking from "./Booking";
import Backdrop from "./Backdrop";
import { armadilloPage, logo, phone } from "./content";
import {
  readLanguage,
  saveLanguage,
  translations,
  type Language,
} from "./i18n";
import poster from "../ui-design/prototype/assets/stage.png";

function Hero({ language }: { language: Language }) {
  const copy = translations[language].hero;
  return (
    <section
      id="home"
      className="relative isolate grid place-items-center overflow-hidden text-center"
    >
      <Backdrop />
      <div className="headline">
        <p className="tag">San Antonio ✦ Texas</p>
        <h1>
          DJ Robert <em>Martinez</em>
        </h1>
        <a className="cta" href="#book">
          {copy.book} <span>↗</span>
        </a>
      </div>
      <a className="down" href="#events">
        {copy.explore} ↓
      </a>
      <a className="listen" href="#music">
        {copy.listen} ↓
      </a>
    </section>
  );
}

function Events({ language }: { language: Language }) {
  const copy = translations[language].events;
  return (
    <section id="events" className="split">
      <img
        src={poster}
        loading="lazy"
        width="1672"
        height="941"
        className="h-auto"
        alt={copy.posterAlt}
      />
      <div>
        <p className="tag">{copy.tag}</p>
        <h2>
          {copy.heading}
          <br />
          {copy.continuation} <em>{copy.emphasis}</em>
        </h2>
        <p>{copy.intro}</p>
        <div className="row">
          <strong>{copy.private}</strong>
          {copy.privateDetails}
        </div>
        <div className="row">
          <strong>{copy.nightlife}</strong>
          {copy.nightlifeDetails}
        </div>
        <a className="line" href="#book">
          {copy.inquiry} ↗
        </a>
      </div>
    </section>
  );
}

function Services({ language }: { language: Language }) {
  const copy = translations[language].services;
  return (
    <section id="services" aria-labelledby="services-heading">
      <div className="services-heading">
        <h2 id="services-heading">
          {copy.heading} <em>{copy.emphasis}</em>
        </h2>
        <a className="line" href="#book">
          {copy.inquiry} ↗
        </a>
      </div>
      <ul className="services-list">
        {copy.items.map((service) => (
          <li key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const copy = translations[language].navigation;
  useEffect(() => saveLanguage(language), [language]);
  useEffect(
    () =>
      inView(".photos, .split h2, #services h2, form", (element) => {
        element.classList.add("revealed");
      }),
    [],
  );
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-2 justify-between">
        <a href="#home" className="logo" aria-label={copy.home}>
          <img src={logo} alt="Robert DJ" />
        </a>
        <nav aria-label={copy.main}>
          <a href="#events">{copy.events}</a>
          <a href="#services">{copy.services}</a>
          <a href="#music">{copy.music}</a>
          <a href="#gallery">{copy.gallery}</a>
          <a
            className="social-link"
            href={armadilloPage}
            target="_blank"
            rel="noopener noreferrer"
          >
            Armadillo Music ↗
          </a>
        </nav>
        <div className="header-actions">
          <div
            className="language-toggle"
            role="group"
            aria-label={copy.language}
          >
            <button
              type="button"
              lang="en"
              aria-label="English"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              <span aria-hidden="true">🇺🇸</span> EN
            </button>
            <button
              type="button"
              lang="es"
              aria-label="Español"
              aria-pressed={language === "es"}
              onClick={() => setLanguage("es")}
            >
              <span aria-hidden="true">🇲🇽</span> ES
            </button>
          </div>
          <a className="call" href={phone} aria-label={copy.call}>
            <span className="call-label">{copy.call}</span>
            <span className="call-short">{copy.callShort}</span> ↗
          </a>
        </div>
      </header>
      <main>
        <Hero language={language} />
        <Events language={language} />
        <Services language={language} />
        <Player language={language} />
        <Gallery language={language} />
        <Booking language={language} />
      </main>
      <footer>
        <a href={armadilloPage} target="_blank" rel="noopener noreferrer">
          Armadillo Music ↗
        </a>
        <a href="#home">{copy.backToTop} ↑</a>
      </footer>
    </>
  );
}
