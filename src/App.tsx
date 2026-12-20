import { useEffect } from "react";
import { inView } from "motion";
import Player from "./Player";
import Gallery from "./Gallery";
import Booking from "./Booking";
import Backdrop from "./Backdrop";
import { logo, phone } from "./content";
import poster from "../ui-design/prototype/assets/stage.png";

function Hero() {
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
          Book Now <span>↗</span>
        </a>
      </div>
      <a className="down" href="#events">
        Explore ↓
      </a>
      <a className="listen" href="#music">
        Spin the vinyl ↓
      </a>
    </section>
  );
}

function Events() {
  return (
    <section id="events" className="split">
      <img
        src={poster}
        loading="lazy"
        width="1672"
        height="941"
        className="h-auto"
        alt="Concert poster of Robert framed by the San Antonio skyline and a gold sun"
      />
      <div>
        <p className="tag">Meet DJ Robert Martinez</p>
        <h2>
          From the fiesta
          <br />
          to the <em>club.</em>
        </h2>
        <p>
          Planning a family celebration or booking a DJ for your venue? Tell
          Robert what you want to hear on the dance floor.
        </p>
        <div className="row">
          <strong>Private celebrations</strong>Weddings, quinceañeras &amp;
          birthdays
        </div>
        <div className="row">
          <strong>Nightlife</strong>Clubs, bars &amp; promoter events
        </div>
        <a className="line" href="#book">
          Ask about your date ↗
        </a>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(
    () =>
      inView(".photos, .split h2, form", (element) => {
        element.classList.add("revealed");
      }),
    [],
  );
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-2 justify-between">
        <a href="#home" className="logo" aria-label="Robert DJ home">
          <img src={logo} alt="Robert DJ" />
        </a>
        <nav aria-label="Main">
          <a href="#events">Events</a>
          <a href="#music">Music</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <a className="call" href={phone}>
          Call Robert ↗
        </a>
      </header>
      <main>
        <Hero />
        <Events />
        <Player />
        <Gallery />
        <Booking />
      </main>
      <footer>
        <a href="https://www.facebook.com/robert.martinez.92775838">
          Facebook ↗
        </a>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
