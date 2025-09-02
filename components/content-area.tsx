import type { ReactNode } from "react"
import { BookOpen, Globe, Network, Server, Shield, Clock, Building, CheckCircle } from "lucide-react"

interface ContentAreaProps {
  content: {
    title: string
    content: string | ReactNode
  }
}

export function ContentArea({ content }: ContentAreaProps) {
  const getTopicIcon = (title: string) => {
    if (title.includes("Internet") || title.includes("Web")) return <Globe className="h-8 w-8 text-primary" />
    if (title.includes("Redes") || title.includes("Comunicación")) return <Network className="h-8 w-8 text-primary" />
    if (title.includes("Protocolos")) return <Shield className="h-8 w-8 text-primary" />
    if (title.includes("Historia")) return <Clock className="h-8 w-8 text-primary" />
    if (title.includes("Sistemas")) return <Server className="h-8 w-8 text-primary" />
    if (title.includes("Organizaciones")) return <Building className="h-8 w-8 text-primary" />
    if (title.includes("Autoevaluación")) return <CheckCircle className="h-8 w-8 text-primary" />
    return <BookOpen className="h-8 w-8 text-primary" />
  }

  const getTopicImage = (title: string) => {
    if (title.includes("Introducción")) return "/computer-network-diagram-with-connected-devices.png"
    if (title.includes("Elementos")) return "/communication-elements-sender-receiver-channel.png"
    if (title.includes("Protocolos")) return "/tcp-ip-protocol-stack-layers-diagram.png"
    if (title.includes("Historia")) return "/internet-history-timeline-evolution.png"
    if (title.includes("Línea de Tiempo")) return "/interactive-timeline-technology-evolution.png"
    if (title.includes("Clasificación")) return "/network-types-lan-wan-man-topology.png"
    if (title.includes("Sistemas")) return "/distributed-systems-client-server-architecture.png"
    if (title.includes("Versiones")) return "/web-evolution-1-0-2-0-3-0-4-0.png"
    if (title.includes("Organizaciones")) return "/internet-governance-organizations-icann-ietf.png"
    if (title.includes("Autoevaluación")) return "/quiz-evaluation-test-questions.png"
    return "/technology-education-learning.png"
  }

  const formatContent = (contentText: string) => {
    if (typeof contentText !== "string") return contentText

    let formattedContent = contentText
      // Negrillas para subtítulos principales
      .replace(/Transmisión vs\. Comunicación/g, "<strong>Transmisión vs. Comunicación</strong>")
      .replace(/Elementos de la Comunicación/g, "<strong>Elementos de la Comunicación</strong>")
      .replace(/Protocolos Principales/g, "<strong>Protocolos Principales</strong>")
      .replace(/Algoritmo de Dijkstra/g, "<strong>Algoritmo de Dijkstra</strong>")
      .replace(/Por Alcance Geográfico/g, "<strong>Por Alcance Geográfico</strong>")
      .replace(/Por Relación Funcional/g, "<strong>Por Relación Funcional</strong>")
      .replace(/Por Topología/g, "<strong>Por Topología</strong>")
      .replace(/Por Tipo de Transmisión/g, "<strong>Por Tipo de Transmisión</strong>")
      .replace(/Por Propiedad/g, "<strong>Por Propiedad</strong>")
      .replace(
        /Características de los Sistemas Distribuidos/g,
        "<strong>Características de los Sistemas Distribuidos</strong>",
      )
      .replace(/Modelos Principales/g, "<strong>Modelos Principales</strong>")
      .replace(/Ejemplos Reales/g, "<strong>Ejemplos Reales</strong>")
      .replace(/Ventajas/g, "<strong>Ventajas</strong>")
      .replace(/Desventajas/g, "<strong>Desventajas</strong>")
      .replace(/Web 1\.0/g, "<strong>Web 1.0</strong>")
      .replace(/Web 2\.0/g, "<strong>Web 2.0</strong>")
      .replace(/Web 3\.0/g, "<strong>Web 3.0</strong>")
      .replace(/Web 4\.0/g, "<strong>Web 4.0</strong>")
      .replace(/Organizaciones Principales/g, "<strong>Organizaciones Principales</strong>")
      .replace(/Registros Regionales de Internet $$RIRs$$/g, "<strong>Registros Regionales de Internet (RIRs)</strong>")
      .replace(/Cliente-Servidor/g, "<strong>Cliente-Servidor</strong>")
      .replace(/Peer-to-Peer $$P2P$$/g, "<strong>Peer-to-Peer (P2P)</strong>")
      .replace(/Características principales/g, "<strong>Características principales</strong>")
      .replace(/Ejemplos/g, "<strong>Ejemplos</strong>")
      .replace(/Definición/g, "<strong>Definición</strong>")
      .replace(/Características/g, "<strong>Características</strong>")
      .replace(/Funciones principales/g, "<strong>Funciones principales</strong>")

    // Formato especial para Historia de Internet
    if (contentText.includes("Etapas Principales de la Historia del Internet")) {
      formattedContent = formattedContent
        .replace(
          /Etapas Principales de la Historia del Internet/g,
          "<strong>Etapas Principales de la Historia del Internet</strong>",
        )
        .replace(/(\d{4}(?:-\d{4})?)/g, "<strong>$1</strong>")
    }

    return (
      <div
        className="text-foreground leading-relaxed whitespace-pre-line text-lg font-sans"
        dangerouslySetInnerHTML={{ __html: formattedContent }}
      />
    )
  }

  return (
    <div className="p-8 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5 rounded-2xl shadow-xl border border-border p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="animate-float">{getTopicIcon(content.title)}</div>
                <h1 className="text-4xl font-bold text-foreground font-sans text-balance">{content.title}</h1>
              </div>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-4"></div>
            </div>
            <div className="flex justify-center">
              <img
                src={getTopicImage(content.title) || "/placeholder.svg"}
                alt={`Ilustración de ${content.title}`}
                className="rounded-xl shadow-lg max-w-full h-auto border border-border/30"
              />
            </div>
          </div>
        </div>

        <div className="bg-muted/20 rounded-2xl p-8 border border-border/30 hover:shadow-lg transition-all duration-300 hover:bg-muted/30">
          {typeof content.content === "string" ? formatContent(content.content) : content.content}
        </div>

        <div className="flex justify-center items-center gap-4 opacity-30 mt-12">
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse hover:scale-150 transition-transform cursor-pointer"></div>
          <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-secondary hover:h-1 transition-all"></div>
          <div className="w-4 h-4 bg-secondary rounded-full animate-pulse delay-300 hover:scale-150 transition-transform cursor-pointer"></div>
          <div className="w-16 h-0.5 bg-gradient-to-r from-secondary to-primary hover:h-1 transition-all"></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse delay-700 hover:scale-150 transition-transform cursor-pointer"></div>
        </div>
      </div>
    </div>
  )
}
