"use client"

import { useState } from "react"
import { TopNavigation } from "@/components/top-navigation"
import { ContentArea } from "@/components/content-area"
import { InteractiveTimeline } from "@/components/interactive-timeline"
import { QuizComponent } from "@/components/quiz-component"

const topics = [
  "Introducción a Redes",
  "Elementos de la Comunicación",
  "Protocolos de Comunicación",
  "Historia de Internet",
  "Línea de Tiempo Interactiva",
  "Clasificación de Redes",
  "Sistemas Distribuidos",
  "Versiones de la Web",
  "Organizaciones Reguladoras",
  "Autoevaluación",
]

const content = {
  "Introducción a Redes": {
    title: "Introducción a Redes",
    content: `Las redes de computadoras son uno de los pilares fundamentales de la sociedad digital. 🌐 En su esencia, una red es un conjunto de dispositivos interconectados que permiten la comunicación, el intercambio de datos y la optimización de recursos. Puede tratarse de algo tan simple como dos computadores enlazados mediante un cable, o tan complejo como la gigantesca red global que hoy conocemos como Internet.

Lo fascinante de las redes es que han transformado la manera en que vivimos y trabajamos. 📲 Gracias a ellas podemos enviar un mensaje instantáneo a otra persona al otro lado del mundo, compartir un documento en segundos o acceder a servicios en la nube sin necesidad de tener los programas instalados en nuestro propio equipo. Estas interacciones, que parecen cotidianas y simples, son el resultado de una arquitectura invisible de cables, servidores, satélites y protocolos que trabajan en sincronía.

Con el paso de los años, las redes se han expandido más allá de los computadores. Hoy en día, miles de millones de dispositivos están conectados: teléfonos móviles, televisores, relojes inteligentes, cámaras de seguridad, electrodomésticos y sensores en fábricas o ciudades inteligentes. Este fenómeno, conocido como el Internet de las Cosas (IoT), muestra cómo la interconexión ya no se limita a la comunicación humana, sino que incluye a los objetos que usamos diariamente. 🏙️

Pero las redes no solo se componen de cables y aparatos. Detrás de cada interacción existen protocolos de comunicación que organizan el flujo de información, garantizan que los datos lleguen completos y seguros, y hacen posible que un mensaje escrito en un dispositivo Android pueda recibirse en un iPhone, o que una computadora con Windows pueda compartir archivos con un servidor Linux.`,
  },
  "Elementos de la Comunicación": {
    title: "Elementos de la Comunicación",
    content: `En cualquier sistema de comunicación existen elementos clave que deben interactuar para que un mensaje sea transmitido y comprendido. En el contexto de las redes, estos elementos son la base para entender cómo los datos viajan de un punto a otro. Los principales son:

Emisor: El dispositivo que origina el mensaje (ejemplo: tu computadora al enviar un correo electrónico).

Receptor: El dispositivo que recibe el mensaje (ejemplo: el servidor de correo del destinatario).

Mensaje: La información que se va a transmitir (ejemplo: el contenido de tu correo).

Medio: El canal físico o inalámbrico por el que viaja el mensaje (ejemplo: cables de fibra óptica, ondas de radio).

Ruido: Cualquier interferencia que puede distorsionar o corromper el mensaje durante la transmisión (ejemplo: interferencia eléctrica en un cable).

Código: El lenguaje o protocolo utilizado para que el mensaje sea comprensible (ejemplo: TCP/IP, HTTP).

Retroalimentación: La confirmación que indica que el receptor ha recibido e interpretado el mensaje correctamente.

Transmisión vs. Comunicación

Es importante diferenciar estos dos conceptos:

Transmisión: Es simplemente el acto de enviar datos de un punto a otro. Se considera exitosa si los datos llegan a destino, aunque no necesariamente sean útiles o comprensibles.
Ejemplo: un archivo puede transmitirse, pero si llega corrupto no hubo comunicación efectiva.

Comunicación: Implica que el mensaje fue transmitido, recibido y comprendido correctamente. El proceso es completo cuando existe una respuesta o confirmación del receptor.
Ejemplo: los protocolos de red aseguran que la comunicación, y no solo la transmisión, sea exitosa.`,
  },
  "Protocolos de Comunicación": {
    title: "Protocolos de Comunicación",
    content: `Un protocolo es un conjunto de reglas que definen cómo se formatean, transmiten y reciben los datos en una red. Sin ellos, los dispositivos no podrían entenderse.

El pilar de Internet: TCP/IP 👯‍♂️

TCP → divide los datos en paquetes y asegura que lleguen completos y ordenados.

IP → asigna direcciones a los dispositivos y guía los paquetes hasta su destino.

Otros Protocolos Importantes

HTTP/HTTPS → navegación web 🌍.

FTP → transferencia de archivos.

SMTP → envío de correos electrónicos 📧.

👉 Aquí se conecta el algoritmo de Dijkstra, ya que IP necesita encontrar la mejor ruta entre dos nodos.

Algoritmo de Dijkstra 🧮 (Enrutamiento en Redes)

El algoritmo de Dijkstra se utiliza en redes para calcular la ruta más corta entre dos nodos en un grafo (una red).

Ejemplo:
Si quieres enviar un paquete desde tu PC hasta un servidor en otro continente, el protocolo IP consulta las tablas de enrutamiento. Estos cálculos internos usan algoritmos como Dijkstra para decidir cuál es el camino más rápido y eficiente evitando congestiones.

🔹 Funcionamiento básico:

Cada nodo de la red conoce sus vecinos y los costos (tiempo, distancia o congestión).

Dijkstra elige el camino más corto desde un nodo inicial hacia todos los demás.

El resultado es la mejor ruta de envío de los paquetes.

✈️ Es como planear un viaje:

La red es el mapa.

Los routers son las ciudades.

Dijkstra te dice qué carreteras tomar para llegar más rápido.

Este algoritmo se implementa en protocolos como OSPF (Open Shortest Path First).`,
  },
  "Historia de Internet": {
    title: "Historia de Internet",
    content: `El Internet no surgió de un día para otro, sino como resultado de avances científicos, necesidades militares y el deseo de compartir información. En los años 50 y 60, en plena Guerra Fría, Estados Unidos buscaba un sistema de comunicación que resistiera posibles ataques y que no dependiera de un único centro. A la vez, las computadoras empezaban a expandirse en universidades y laboratorios, lo que generó la necesidad de conectarlas para intercambiar datos.

🕰️ Etapas principales de la historia del Internet

🔹 Años 60: El nacimiento de ARPANET

En 1969 se crea ARPANET, financiada por la agencia militar DARPA.

Fue la primera red que conectó computadoras en distintas universidades (UCLA, Stanford, UC Santa Barbara y Utah).

Se basaba en la idea de enviar la información en paquetes, lo que permitía que los mensajes llegaran incluso si un camino de la red fallaba.

🔹 Años 70: Protocolos y expansión

Se inventa el correo electrónico (1971) como una de las primeras aplicaciones útiles.

Se desarrolla el protocolo TCP/IP (1974), que se convertiría en el lenguaje estándar de las redes.

ARPANET se fue ampliando y empezó a conectar instituciones fuera de EE. UU.

🔹 Años 80: Nace el Internet moderno

En 1983 ARPANET adopta oficialmente TCP/IP → este momento se considera el nacimiento del Internet.

Surgen otras redes académicas y de investigación que luego se interconectan.

En 1985 se crean los primeros dominios (.com, .org, .net).

🔹 Años 90: La World Wide Web

Tim Berners-Lee, en el CERN, inventa la World Wide Web (WWW) (1989–1991), con páginas enlazadas mediante hipertexto.

Aparecen los primeros navegadores web (Mosaic, Netscape).

Internet deja de ser solo académico y se abre al uso comercial y doméstico.

Nacen buscadores como Yahoo! (1994) y más tarde Google (1998).

🔹 Años 2000: La era social y móvil

Internet se vuelve masivo con las redes sociales: Facebook (2004), YouTube (2005), Twitter (2006).

La llegada de los smartphones e Internet móvil (iPhone, 2007) convierte la red en algo portátil.

Surgen plataformas de comercio electrónico, mensajería instantánea y servicios en la nube.

🔹 Años 2010–2020: Internet en todas partes

Explosión del streaming (Netflix, Spotify, Twitch).

Uso global de la nube y de aplicaciones colaborativas.

Aparición del Internet de las cosas (IoT) y mayor protagonismo de la inteligencia artificial.

Más de la mitad de la humanidad se conecta a la red.

🔹 Hoy y futuro

Actualmente, más de 5 mil millones de personas usan Internet en todo el mundo.

Se habla de la Web3, la descentralización con blockchain, el metaverso y la IA generativa.

Internet ya no es solo una herramienta: es la infraestructura básica de la vida moderna, presente en la educación, el trabajo, la comunicación y el entretenimiento.

✨ En resumen: Internet nació como un proyecto militar en los años 60, se convirtió en una red académica en los 70–80, se abrió al público en los 90 con la web, se masificó con las redes sociales y móviles en los 2000, y hoy es el sistema nervioso del mundo digital.`,
  },
  "Línea de Tiempo Interactiva": {
    title: "Línea de Tiempo Interactiva",
    content: <InteractiveTimeline />,
  },
  "Clasificación de Redes": {
    title: "Clasificación de Redes",
    content: `🔹 1. Según su alcance geográfico

PAN (Personal Area Network): Redes personales, de pocos metros. Ejemplo: Bluetooth, conexión entre celular y audífonos. 🎧

LAN (Local Area Network): Red local en un área pequeña (casa, oficina, colegio). Ejemplo: WiFi doméstico. 🏠

MAN (Metropolitan Area Network): Cubre una ciudad o campus universitario. Ejemplo: red de transporte público con Internet. 🏙️

WAN (Wide Area Network): Red de gran alcance que conecta países o continentes. Ejemplo: Internet. 🌍

🔹 2. Según la relación funcional (arquitectura)

Cliente–servidor: Hay un servidor que provee recursos y clientes que los consumen. Ejemplo: páginas web. 💻➡️🌐

Punto a punto (P2P): Todos los equipos pueden ser clientes y servidores a la vez. Ejemplo: torrent. 🔄

🔹 3. Según la topología física o lógica

En bus: Todos los dispositivos comparten un mismo canal. 🚌

En estrella: Todos se conectan a un nodo central (router o switch). ⭐

En anillo: Los equipos forman un círculo, la señal pasa por todos. 🔄

Malla: Todos los dispositivos están interconectados. Resiliente y robusta. #️⃣

Árbol: Combinación de estrella y bus, en jerarquías. 🌳

🔹 4. Según el tipo de transmisión

Unicast: Comunicación de uno a uno (ej: correo electrónico). ✉️

Broadcast: De uno a todos los nodos de la red (ej: TV abierta). 📡

Multicast: De uno a un grupo específico de nodos (ej: streaming en vivo). 🎥

🔹 5. Según la propiedad

Privadas: Administradas por personas o empresas. Ejemplo: la red de una oficina. 🏢

Públicas: De acceso libre para cualquiera. Ejemplo: WiFi de un parque. 🌐`,
  },
  "Sistemas Distribuidos": {
    title: "Sistemas Distribuidos",
    content: `🔹 ¿Qué son?

Un sistema distribuido es un conjunto de computadoras autónomas conectadas por una red que funcionan como un único sistema coherente.
Su objetivo principal es compartir recursos, mejorar la fiabilidad y aumentar el rendimiento.

🔹 Características

Transparencia: El usuario no distingue si trabaja con una o varias máquinas.

Concurrencia: Permite ejecutar múltiples procesos al mismo tiempo.

Escalabilidad: Crece fácilmente añadiendo más nodos.

Tolerancia a fallos: El sistema sigue funcionando aunque un nodo falle.

🔹 Modelos principales
✅ Modelo Cliente-Servidor 🤝

Cliente: solicita un servicio (ej: navegador web pidiendo una página).

Servidor: ofrece servicios y atiende múltiples clientes (ej: servidor de Instagram que guarda fotos).

Es el modelo más común en Internet.

✅ Modelo Punto a Punto (P2P) 🔄

Cada nodo puede ser cliente y servidor a la vez.

No existe un servidor central.

Ejemplos: redes de torrents, Bitcoin y otras criptomonedas.

Es más descentralizado y robusto, pero puede ser más complejo de coordinar.

🔹 Ejemplos reales

Internet en general.

Redes sociales como Facebook y Twitter (basadas en cliente-servidor).

Criptomonedas y blockchain (basadas en P2P).

Servicios en la nube (AWS, Google Cloud).

Sistemas de Big Data como Hadoop.

🔹 Ventajas

✅ Mayor rendimiento y velocidad.
✅ Escalabilidad flexible.
✅ Alta fiabilidad frente a fallos.
✅ Aprovechamiento compartido de recursos.

🔹 Desventajas

❌ Complejidad en diseño y coordinación.
❌ Problemas de seguridad.
❌ Difícil depuración de errores.
❌ Dependencia de la red.`,
  },
  "Versiones de la Web": {
    title: "Versiones de la Web",
    content: `🔹 Web 1.0 (La Web estática) – 1990s

Características:

Páginas estáticas, solo de lectura.

Información publicada por empresas o instituciones.

Muy poca interacción del usuario.

Ejemplos: Páginas informativas de universidades, enciclopedias digitales iniciales.

👉 El usuario era un consumidor pasivo.

🔹 Web 2.0 (La Web social e interactiva) – 2000s

Características:

Contenido dinámico e interactivo.

Los usuarios pueden crear y compartir contenido (blogs, redes sociales).

Auge de las plataformas colaborativas.

Ejemplos: Facebook, YouTube, Wikipedia, Twitter, Instagram.

👉 El usuario es creador y consumidor (prosumidor).

🔹 Web 3.0 (La Web semántica y descentralizada) – 2010s–presente

Características:

Uso de inteligencia artificial y machine learning para personalizar la experiencia.

Datos más conectados y comprensibles por las máquinas (Web semántica).

Apuesta por la descentralización: blockchain, criptomonedas, contratos inteligentes.

Ejemplos:

Aplicaciones descentralizadas (dApps).

Criptomonedas como Bitcoin y Ethereum.

Plataformas con IA que recomiendan contenido (Netflix, Spotify).

👉 El usuario tiene más control sobre sus datos y transacciones.

🔹 Web 4.0 (En desarrollo, la Web inteligente y ubicua)

Características:

Integración con la inteligencia artificial avanzada y el Internet de las Cosas (IoT).

Experiencias inmersivas con realidad aumentada y virtual (Metaverso).

Comunicación más natural entre humanos y máquinas (chatbots, asistentes virtuales).

Ejemplos:

Metaverso de Meta.

Asistentes como Alexa, Siri, ChatGPT.

Dispositivos inteligentes conectados (casas inteligentes).

👉 Busca una Web totalmente integrada en la vida diaria.`,
  },
  "Organizaciones Reguladoras": {
    title: "Organizaciones Reguladoras",
    content: `🔹 1. ICANN (Internet Corporation for Assigned Names and Numbers)

Se encarga de gestionar los nombres de dominio (.com, .org, .net, etc.) y las direcciones IP.

Define las políticas para que no existan duplicados y para que la red funcione de forma ordenada.

Ejemplo: garantiza que una página web tenga una dirección única en todo el mundo.

🔹 2. IANA (Internet Assigned Numbers Authority)

Funciona bajo ICANN.

Administra los números IP, los identificadores de protocolos y el sistema de nombres de dominio raíz.

Es como el "registro civil" de direcciones de Internet.

🔹 3. IETF (Internet Engineering Task Force)

Comunidad internacional de ingenieros.

Desarrolla y promueve estándares técnicos y protocolos (ej: TCP/IP, HTTP, SMTP).

Sus especificaciones se publican en documentos llamados RFC (Request for Comments).

🔹 4. W3C (World Wide Web Consortium)

Fundado por Tim Berners-Lee, creador de la WWW.

Desarrolla estándares web: HTML, CSS, XML, accesibilidad, etc.

Busca que la Web sea abierta, universal y accesible para todos.

🔹 5. ISOC (Internet Society)

Organización sin ánimo de lucro.

Promueve el desarrollo abierto de Internet en todo el mundo.

Apoya al IETF y trabaja en temas de política, educación y gobernanza.

🔹 6. ITU (Unión Internacional de Telecomunicaciones)

Agencia de la ONU.

Regula aspectos de telecomunicaciones globales, frecuencias de radio y satélites.

Participa en decisiones sobre conectividad a nivel internacional.

🔹 7. LACNIC, ARIN, RIPE NCC, APNIC, AFRINIC (Registros Regionales de Internet – RIRs)

Se encargan de distribuir direcciones IP y números de red en sus regiones.

ARIN: Norteamérica.

LACNIC: Latinoamérica y Caribe.

RIPE NCC: Europa, Medio Oriente y Asia Central.

APNIC: Asia y Pacífico.

AFRINIC: África.`,
  },
  Autoevaluación: {
    title: "Autoevaluación",
    content: <QuizComponent />,
  },
}

export default function RedesWeb() {
  const [selectedTopic, setSelectedTopic] = useState("Introducción a Redes")

  return (
    <div className="min-h-screen bg-background tech-pattern">
      <TopNavigation topics={topics} selectedTopic={selectedTopic} onTopicSelect={setSelectedTopic} />
      <ContentArea content={content[selectedTopic as keyof typeof content]} />
    </div>
  )
}
