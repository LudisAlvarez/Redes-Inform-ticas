"use client"

import { useState } from "react"

interface TimelineEvent {
  year: string
  title: string
  description: string
  emoji: string
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "1969",
    title: "ARPANET",
    description:
      "Se establece la primera conexión entre computadoras de UCLA y SRI. Considerado el precursor directo de Internet.",
    emoji: "💻",
  },
  {
    year: "1971",
    title: "Correo electrónico",
    description:
      "Ray Tomlinson envía el primer email de la historia, usando el símbolo @ para separar usuario y servidor.",
    emoji: "📧",
  },
  {
    year: "1974",
    title: "TCP/IP",
    description:
      "Vint Cerf y Bob Kahn desarrollan el Protocolo de Control de Transmisión y el Protocolo de Internet, la base de la comunicación en red.",
    emoji: "📄",
  },
  {
    year: "1983",
    title: 'Nace "Internet" oficialmente',
    description:
      "ARPANET adopta TCP/IP como estándar. También surge el sistema de nombres de dominio (DNS) que permite usar direcciones como .com.",
    emoji: "🌐",
  },
  {
    year: "1985",
    title: "Primer dominio registrado",
    description: "Se registra symbolics.com, considerado el primer dominio de Internet.",
    emoji: "🔠",
  },
  {
    year: "1989",
    title: "La World Wide Web",
    description:
      "Tim Berners-Lee propone la idea de la World Wide Web en el CERN. Su objetivo: compartir información científica mediante hipertexto.",
    emoji: "🕸️",
  },
  {
    year: "1991",
    title: "Primera página web",
    description: "Se publica la primera página web, accesible públicamente.",
    emoji: "🌍",
  },
  {
    year: "1993",
    title: "Mosaic",
    description:
      "Se lanza el navegador Mosaic, el primero en mostrar imágenes junto a texto, acercando la Web al gran público.",
    emoji: "🖼️",
  },
  {
    year: "1995",
    title: "Comercio electrónico",
    description: "Nacen Amazon y eBay, marcando el inicio del comercio electrónico masivo.",
    emoji: "🛒",
  },
  {
    year: "1998",
    title: "Google",
    description: "Larry Page y Sergey Brin fundan Google. Su algoritmo PageRank revoluciona la búsqueda en Internet.",
    emoji: "🔎",
  },
  {
    year: "2001",
    title: "Wikipedia",
    description: "Se crea Wikipedia, la enciclopedia colaborativa más grande del mundo.",
    emoji: "📚",
  },
  {
    year: "2004",
    title: "Web 2.0",
    description:
      'Inicia la era de la "Web Social". Se fundan Facebook y Gmail, marcando el auge del contenido generado por los usuarios.',
    emoji: "👥",
  },
  {
    year: "2005",
    title: "YouTube",
    description: "Se lanza YouTube, transformando la forma de compartir y consumir video en línea.",
    emoji: "🎥",
  },
  {
    year: "2006",
    title: "Twitter",
    description: "Aparece Twitter (hoy X), impulsando la comunicación instantánea y el microblogging.",
    emoji: "🐦",
  },
  {
    year: "2007",
    title: "El iPhone",
    description:
      "Apple lanza el iPhone, que revoluciona el acceso móvil a Internet y da origen a la economía de las apps.",
    emoji: "📱",
  },
  {
    year: "2010",
    title: "Instagram",
    description: "Se lanza Instagram, cambiando la forma de compartir fotos y generando la cultura de los influencers.",
    emoji: "📸",
  },
  {
    year: "2011",
    title: "Nube y mensajería",
    description:
      "Surge Google Drive y WhatsApp comienza a masificarse, consolidando el almacenamiento en la nube y la mensajería instantánea global.",
    emoji: "☁️💬",
  },
  {
    year: "2016",
    title: "Streaming masivo",
    description:
      "Netflix se expande globalmente y Spotify se consolida, cambiando para siempre el consumo de películas, series y música.",
    emoji: "🎶🎬",
  },
  {
    year: "2020",
    title: "Internet en pandemia",
    description:
      "Con el COVID-19, el teletrabajo, la educación virtual y las videollamadas (Zoom, Meet) convierten a Internet en esencial para la vida diaria.",
    emoji: "🏠💻",
  },
  {
    year: "2023–2024",
    title: "Inteligencia Artificial Generativa",
    description:
      "Herramientas como ChatGPT y MidJourney popularizan la IA generativa, abriendo una nueva era en la interacción con Internet.",
    emoji: "🤖",
  },
]

export function InteractiveTimeline() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="relative">
        {/* Línea vertical principal */}
        <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500"></div>

        {/* Eventos de la línea de tiempo */}
        <div className="space-y-8">
          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className={`relative flex items-start cursor-pointer transition-all duration-300 ${
                selectedEvent === index ? "scale-105" : "hover:scale-102"
              }`}
              onClick={() => setSelectedEvent(selectedEvent === index ? null : index)}
            >
              {/* Punto en la línea */}
              <div
                className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 transition-all duration-300 ${
                  selectedEvent === index
                    ? "bg-blue-500 border-blue-300 shadow-lg shadow-blue-200"
                    : "bg-white border-gray-300 hover:border-blue-400"
                }`}
              >
                <span className="text-2xl">{event.emoji}</span>
              </div>

              {/* Contenido del evento */}
              <div
                className={`ml-6 flex-1 transition-all duration-300 ${
                  selectedEvent === index ? "transform translate-x-2" : ""
                }`}
              >
                <div
                  className={`bg-white rounded-lg shadow-md p-4 border-l-4 transition-all duration-300 ${
                    selectedEvent === index ? "border-l-blue-500 shadow-lg" : "border-l-gray-300 hover:shadow-lg"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`text-lg font-bold px-3 py-1 rounded-full transition-colors duration-300 ${
                        selectedEvent === index ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {event.year}
                    </span>
                    <h3
                      className={`text-xl font-semibold transition-colors duration-300 ${
                        selectedEvent === index ? "text-blue-600" : "text-gray-800"
                      }`}
                    >
                      {event.title}
                    </h3>
                  </div>

                  <div className="opacity-100">
                    <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Indicador de interactividad */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        💡 Haz clic en cualquier evento para expandir la información
      </div>
    </div>
  )
}
