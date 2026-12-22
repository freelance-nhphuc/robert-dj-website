export type Language = "en" | "es";

const en = {
  navigation: {
    home: "Robert DJ home",
    main: "Main",
    events: "Events",
    services: "Services",
    music: "Music",
    gallery: "Gallery",
    call: "Call Robert",
    callShort: "Call",
    backToTop: "Back to top",
    language: "Website language",
  },
  hero: {
    book: "Book Now",
    explore: "Explore",
    listen: "Spin the vinyl",
  },
  events: {
    posterAlt:
      "Concert poster of Robert framed by the San Antonio skyline and a gold sun",
    tag: "Meet DJ Robert Martinez",
    heading: "From the fiesta",
    emphasis: "club.",
    continuation: "to the",
    intro:
      "Planning a family celebration or booking a DJ for your venue? Tell Robert what you want to hear on the dance floor.",
    private: "Private celebrations",
    privateDetails: "Weddings, quinceañeras & birthdays",
    nightlife: "Nightlife",
    nightlifeDetails: "Clubs, bars & promoter events",
    inquiry: "Ask about your date",
  },
  services: {
    heading: "Music for",
    emphasis: "every occasion.",
    items: [
      {
        title: "Weddings",
        description: "Music for your ceremony, reception and dance floor.",
      },
      {
        title: "Quinceañeras",
        description: "Music for treasured traditions and a lively celebration.",
      },
      {
        title: "Private parties",
        description: "Birthdays, anniversaries and family gatherings.",
      },
      {
        title: "Corporate events",
        description: "Music and entertainment for company celebrations.",
      },
      {
        title: "Nightclubs & bars",
        description: "High-energy DJ sets for venues and special events.",
      },
      {
        title: "Sound & lighting",
        description: "Professional sound and lighting for your event.",
      },
    ],
    inquiry: "Book your event",
  },
  music: {
    tag: "US Latin hits · Música mexicana",
    heading: "On",
    emphasis: "deck.",
    chooseTrack: "Choose a track",
    by: "by",
    openSpotify: "Open in Spotify",
    unavailable: "Player unavailable",
    loading: "Loading Spotify…",
    seek: "Seek through track",
    previous: "Previous track",
    next: "Next track",
    play: "Play track",
    pause: "Pause track",
    background: "Background music",
    soundOn: "Sound on",
    playMusic: "Play music",
    scratch: "Scratch the vinyl",
    scratchTip: "Drag the vinyl or use the arrow keys to scratch.",
  },
  gallery: {
    viewer: "Gallery viewer",
    close: "Close image",
    previous: "Previous image",
    next: "Next image",
    heading: "Behind the",
    emphasis: "decks.",
  },
  booking: {
    tag: "Bookings",
    heading: "What's your",
    emphasis: "date?",
    intro:
      "Send your event details to Robert on WhatsApp or call him directly.",
    call: "Call",
    name: "Your name",
    eventType: "Event type",
    chooseEvent: "Choose an event",
    eventTypes: {
      "Private celebration": "Private celebration",
      Nightlife: "Nightlife",
      Other: "Other",
    },
    date: "Event date",
    venue: "City or venue",
    details: "Music requests or details (optional)",
    submit: "Continue to WhatsApp",
    confirmation:
      "Review and send your message in WhatsApp. Robert will confirm availability.",
    greeting: "Hi Robert! This is",
    message: "Are you available for my event?",
  },
};

const es: typeof en = {
  navigation: {
    home: "Inicio de DJ Robert",
    main: "Navegación principal",
    events: "Eventos",
    services: "Servicios",
    music: "Música",
    gallery: "Galería",
    call: "Llamar a Robert",
    callShort: "Llamar",
    backToTop: "Volver arriba",
    language: "Idioma del sitio",
  },
  hero: {
    book: "Reserva ahora",
    explore: "Explorar",
    listen: "Gira el vinilo",
  },
  events: {
    posterAlt:
      "Cartel de concierto de Robert con la silueta de San Antonio y un sol dorado",
    tag: "Conoce a DJ Robert Martinez",
    heading: "De la fiesta",
    continuation: "al",
    emphasis: "club.",
    intro:
      "¿Estás planeando una celebración familiar o buscando un DJ para tu local? Cuéntale a Robert qué música quieres escuchar en la pista de baile.",
    private: "Celebraciones privadas",
    privateDetails: "Bodas, quinceañeras y cumpleaños",
    nightlife: "Vida nocturna",
    nightlifeDetails: "Antros, bares y eventos de promotores",
    inquiry: "Consulta tu fecha",
  },
  services: {
    heading: "Música para",
    emphasis: "cada ocasión.",
    items: [
      {
        title: "Bodas",
        description: "Música para tu ceremonia, recepción y pista de baile.",
      },
      {
        title: "Quinceañeras",
        description: "Música para tus tradiciones y una celebración animada.",
      },
      {
        title: "Fiestas privadas",
        description: "Cumpleaños, aniversarios y reuniones familiares.",
      },
      {
        title: "Eventos corporativos",
        description:
          "Música y entretenimiento para celebraciones empresariales.",
      },
      {
        title: "Antros y bares",
        description: "Mezclas con energía para locales y eventos especiales.",
      },
      {
        title: "Sonido e iluminación",
        description: "Sonido e iluminación profesional para tu evento.",
      },
    ],
    inquiry: "Reserva tu evento",
  },
  music: {
    tag: "Éxitos latinos en EE. UU. · Música mexicana",
    heading: "En",
    emphasis: "cabina.",
    chooseTrack: "Elige una canción",
    by: "de",
    openSpotify: "Abrir en Spotify",
    unavailable: "Reproductor no disponible",
    loading: "Cargando Spotify…",
    seek: "Avanzar o retroceder en la canción",
    previous: "Canción anterior",
    next: "Siguiente canción",
    play: "Reproducir",
    pause: "Pausar",
    background: "Música de fondo",
    soundOn: "Sonido activado",
    playMusic: "Reproducir música",
    scratch: "Haz scratch con el vinilo",
    scratchTip:
      "Arrastra el vinilo o usa las flechas del teclado para hacer scratch.",
  },
  gallery: {
    viewer: "Visor de galería",
    close: "Cerrar imagen",
    previous: "Imagen anterior",
    next: "Siguiente imagen",
    heading: "Tras la",
    emphasis: "cabina.",
  },
  booking: {
    tag: "Reservas",
    heading: "¿Cuál es",
    emphasis: "tu fecha?",
    intro:
      "Envíale a Robert los detalles de tu evento por WhatsApp o llámalo directamente.",
    call: "Llamar al",
    name: "Tu nombre",
    eventType: "Tipo de evento",
    chooseEvent: "Elige un evento",
    eventTypes: {
      "Private celebration": "Celebración privada",
      Nightlife: "Vida nocturna",
      Other: "Otro",
    },
    date: "Fecha del evento",
    venue: "Ciudad o lugar del evento",
    details: "Peticiones musicales o detalles (opcional)",
    submit: "Continuar a WhatsApp",
    confirmation:
      "Revisa y envía tu mensaje por WhatsApp. Robert confirmará su disponibilidad.",
    greeting: "¡Hola, Robert! Soy",
    message: "¿Estás disponible para mi evento?",
  },
};

export const translations = { en, es };

const storageKey = "robert-language";

export function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

export function saveLanguage(language: Language) {
  document.documentElement.lang = language;
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // Keep the active language usable when browser storage is unavailable.
  }
}
