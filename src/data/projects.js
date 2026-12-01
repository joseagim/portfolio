/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  DATOS DE LOS PROYECTOS (bilingüe)
 * ─────────────────────────────────────────────────────────────────────────────
 *  - El orden del array es el orden en la home y en la navegación anterior/siguiente.
 *  - Campos comunes (slug, stack, enlaces, imágenes…) arriba; textos en `content.es` y `content.en`.
 *  - Imágenes en /public/projects/<slug>/ :
 *      cover   → portada de la tarjeta (si no existe el archivo, se muestra un placeholder).
 *      gallery → capturas del detalle: [{ src: '/projects/<slug>/1.png', alt: { es, en } }, …]
 *  - Enlaces: cualquier enlace con valor null no se muestra.
 *  - `blocks`: secciones extra que se pintan entre "Mi aportación" y "Aspectos destacados".
 *      Tipos disponibles (ver src/components/projects/ProjectBlocks.jsx):
 *      text · features · phases · architecture · deployment · methodology · recognition · tags · note
 *  - `learned`: "Qué aprendí". Si el array está vacío, la sección no se muestra.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { BusFront, ChefHat, Crown, Guitar, Headphones, TrainFront } from 'lucide-react'

export const projects = [
  // ───────────────────────────────────────────────────────────── 1. TFG
  {
    slug: 'tfg-chess',
    kind: 'academic', // 'academic' | 'personal'
    status: 'inProgress', // 'inProgress' | 'completed'
    badges: ['inProgress'], // 'inProgress' | 'deployed' | 'award'
    icon: Crown, // icono del placeholder cuando no hay imagen
    stack: ['C++', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'React', 'Vite', 'Tailwind'],
    cover: '/projects/tfg-chess/cover.webp',
    gallery: [
      // TODO: añadir capturas cuando existan, p. ej.:
      // { src: '/projects/tfg-chess/1.png', alt: { es: 'Tablero de juego', en: 'Game board' } },
    ],
    links: {
      repos: [], // TODO: añadir { label: 'repo', url: '…' } cuando el repositorio sea público
      demo: null,
      apk: null,
    },
    repoComingSoon: true,
    content: {
      es: {
        title: 'TFG · Plataforma de ajedrez',
        context: 'Trabajo de Fin de Grado',
        team: 'Desarrollo individual',
        tagline:
          'Plataforma web para aprender, mejorar y jugar al ajedrez. Primero con Stockfish como motor y, en una segunda fase, con un motor propio desarrollado desde cero en C++.',
        summary: [
          'Mi Trabajo de Fin de Grado es una plataforma para aprender, mejorar y jugar al ajedrez. El proyecto está en curso y lo desarrollo de forma individual, junto con mi tutor del TFG. Todavía no tiene nombre propio.',
          'Se plantea en dos fases: en la primera construyo la aplicación incorporando Stockfish como motor principal; en la segunda, desarrollaré desde cero un motor de ajedrez propio.',
        ],
        contribution: [
          'Al ser un proyecto individual, me encargo de todo el ciclo de desarrollo: el diseño de la arquitectura, el backend con Java y Spring Boot, la base de datos PostgreSQL, el frontend con React y la contenerización con Docker. En la segunda fase, también del motor de ajedrez en C++.',
        ],
        blocks: [
          {
            type: 'phases',
            title: 'Fases del proyecto',
            items: [
              {
                title: 'Aplicación con Stockfish',
                text: 'Desarrollo de la plataforma incorporando Stockfish como motor principal para jugar, analizar partidas y mejorar.',
              },
              {
                title: 'Motor propio en C++',
                text: 'Desarrollo de un motor de ajedrez propio desde cero en C++, que se incorporará a la plataforma.',
              },
            ],
          },
          {
            type: 'featureGroups',
            title: 'Funcionalidades previstas',
            featured: {
              label: 'Destacado',
              title: 'Modo Show',
              text: 'Enfrentar a dos bots entre sí tantas veces como se quiera. Sirve tanto para disfrutar de una partida en directo, mediante websockets, como para simular cientos o miles de partidas y comparar estadísticas entre motores. Las simulaciones se pueden ver una a una o saltar directamente a los resultados.',
            },
            groups: [
              {
                name: 'Jugar',
                items: [
                  { title: 'Partidas contra el bot', text: 'Jugar partidas contra el motor de ajedrez.' },
                  { title: 'Partidas online', text: 'Jugar partidas en línea contra otras personas.' },
                  { title: 'Partidas en curso', text: 'Acceso a las partidas que se están jugando.' },
                ],
              },
              {
                name: 'Analizar y mejorar',
                items: [
                  { title: 'Revisión de partidas', text: 'Repasar partidas ya jugadas y analizar si cada movimiento fue bueno o malo.' },
                  {
                    title: 'Jugar contra el entrenador',
                    text: 'Como jugar contra el bot, pero pudiendo pedir el mejor movimiento, volver atrás y revisar la posición en ese momento.',
                  },
                  { title: 'Problemas', text: 'Puzzles de ajedrez para entrenar.' },
                  { title: 'Estadísticas personales', text: 'Estadísticas propias de cada jugador.' },
                ],
              },
              {
                name: 'Aprender',
                items: [
                  {
                    title: 'Reglas desde cero',
                    text: 'Aprender cómo se mueve cada pieza y las reglas básicas del ajedrez.',
                  },
                  { title: 'Aperturas y finales', text: 'Aprender aperturas y finales, como los distintos tipos de mate.' },
                ],
              },
            ],
          },
          {
            type: 'architecture',
            diagram: 'chess',
            title: 'Arquitectura',
            caption:
              'Esquema general previsto. El frontend se comunica con el backend, que es quien integra el motor de ajedrez: Stockfish en la primera fase y el motor propio en C++ en la segunda.',
          },
          {
            type: 'text',
            title: 'Motor y tiempo real',
            paragraphs: [
              'Stockfish se conectará al backend en Spring Boot, que será el encargado de comunicarse con el motor y ofrecer sus resultados al resto de la aplicación. En la segunda fase, el motor propio en C++ se integrará en ese mismo punto.',
              'Para el Modo Show en directo se utilizarán websockets, de forma que las partidas entre bots se puedan seguir en tiempo real desde el navegador.',
            ],
          },
        ],
        highlights: [
          'Arquitectura completa: frontend en React, backend en Java con Spring Boot, base de datos PostgreSQL y contenedores Docker.',
          'Integración de Stockfish en el backend como motor principal de la primera fase.',
          'Websockets para retransmitir en directo las partidas del Modo Show.',
          'Simulación de cientos o miles de partidas entre motores para comparar estadísticas.',
          'Desarrollo de un motor de ajedrez propio desde cero en C++.',
        ],
        learned: [
          // TODO: añadir aprendizajes cuando quieras (si se deja vacío, la sección no aparece)
        ],
      },
      en: {
        title: "Bachelor's Thesis · Chess platform",
        context: "Bachelor's Thesis (TFG)",
        team: 'Individual project',
        tagline:
          'A web platform to learn, improve and play chess. Stockfish powers the first phase; in the second, I will build my own chess engine from scratch in C++.',
        summary: [
          "My Bachelor's Thesis is a platform to learn, improve and play chess. It's currently in progress and I'm developing it individually, alongside my thesis supervisor. It doesn't have a name yet.",
          "The project is split into two phases: first, I'm building the application with Stockfish as its main engine; then, I will develop my own chess engine from scratch.",
        ],
        contribution: [
          "As an individual project, I'm responsible for the entire development cycle: architecture design, the Java and Spring Boot backend, the PostgreSQL database, the React frontend and containerisation with Docker. In the second phase, the C++ chess engine as well.",
        ],
        blocks: [
          {
            type: 'phases',
            title: 'Project phases',
            items: [
              {
                title: 'Application powered by Stockfish',
                text: 'Building the platform with Stockfish as the main engine for playing, analysing games and improving.',
              },
              {
                title: 'Custom C++ engine',
                text: 'Developing my own chess engine from scratch in C++, to be integrated into the platform.',
              },
            ],
          },
          {
            type: 'featureGroups',
            title: 'Planned features',
            featured: {
              label: 'Featured',
              title: 'Show mode',
              text: 'Pit two bots against each other as many times as you like. Watch a single game live, streamed over websockets, or simulate hundreds or thousands of games to compare statistics between engines. Simulations can be watched one by one, or you can jump straight to the results.',
            },
            groups: [
              {
                name: 'Play',
                items: [
                  { title: 'Play against the bot', text: 'Play games against the chess engine.' },
                  { title: 'Online games', text: 'Play online against other people.' },
                  { title: 'Ongoing games', text: 'Access to the games currently being played.' },
                ],
              },
              {
                name: 'Analyse and improve',
                items: [
                  { title: 'Game review', text: 'Go back over past games and see whether each move was good or bad.' },
                  {
                    title: 'Play against the coach',
                    text: 'Like playing the bot, but you can ask for the best move, take moves back and review the position at that point.',
                  },
                  { title: 'Puzzles', text: 'Chess problems for training.' },
                  { title: 'Personal statistics', text: 'Your own stats as a player.' },
                ],
              },
              {
                name: 'Learn',
                items: [
                  {
                    title: 'Rules from scratch',
                    text: "Learn how each piece moves and the basic rules of chess.",
                  },
                  { title: 'Openings & endgames', text: 'Learn openings and endgames, such as the different types of checkmate.' },
                ],
              },
            ],
          },
          {
            type: 'architecture',
            diagram: 'chess',
            title: 'Architecture',
            caption:
              'Planned high-level overview. The frontend talks to the backend, which integrates the chess engine: Stockfish in the first phase and the custom C++ engine in the second.',
          },
          {
            type: 'text',
            title: 'Engine & real time',
            paragraphs: [
              'Stockfish will be connected to the Spring Boot backend, which will handle communication with the engine and serve its results to the rest of the application. In the second phase, the custom C++ engine will plug into that same point.',
              'Live Show mode will use websockets, so games between bots can be followed in real time from the browser.',
            ],
          },
        ],
        highlights: [
          'End-to-end architecture: React frontend, Java and Spring Boot backend, PostgreSQL database and Docker containers.',
          'Stockfish integrated into the backend as the main engine for the first phase.',
          'Websockets to stream Show mode games live.',
          'Simulation of hundreds or thousands of engine-vs-engine games to compare statistics.',
          'Building a custom chess engine from scratch in C++.',
        ],
        learned: [],
      },
    },
  },

  // ───────────────────────────────────────────────────────────── 2. TrainTracker
  {
    slug: 'traintracker',
    // API en plan gratuito de Render: se le hace una petición al abrir el portfolio para que esté despierta
    // cuando alguien llegue a la demo (ver src/hooks/useApiWarmup.js). La URL viene de VITE_TRAINTRACKER_API_URL;
    // si la variable no está definida, no se hace ninguna petición.
    warmupUrl: import.meta.env.VITE_TRAINTRACKER_API_URL,
    kind: 'personal',
    status: 'completed',
    badges: ['deployed'],
    icon: TrainFront,
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'React', 'Vite', 'Tailwind'],
    cover: '/projects/traintracker/cover.webp',
    gallery: [
      { src: '/projects/traintracker/1.webp', alt: { es: 'Búsqueda de viajes y resultados', en: 'Trip search and results' } },
      { src: '/projects/traintracker/2.webp', alt: { es: 'Confirmación de la compra', en: 'Purchase confirmation' } },
      { src: '/projects/traintracker/3.webp', alt: { es: 'Mis billetes', en: 'My tickets' } },
      { src: '/projects/traintracker/4.webp', alt: { es: 'Código QR del billete', en: 'Ticket QR code' } },
      { src: '/projects/traintracker/5.webp', alt: { es: 'Panel de validación de QR (administrador)', en: 'QR validation panel (admin)' } },
      { src: '/projects/traintracker/6.webp', alt: { es: 'Billete pendiente de validar', en: 'Ticket pending validation' } },
      { src: '/projects/traintracker/7.webp', alt: { es: 'Billete marcado como escaneado', en: 'Ticket marked as scanned' } },
    ],
    links: {
      repos: [
        { label: 'repoFrontend', url: 'https://github.com/joseagim/train-tracker-frontend' },
        { label: 'repoApi', url: 'https://github.com/joseagim/train-tracker' },
      ],
      // URL tomada del README del repositorio del frontend
      demo: { label: 'demo', url: 'https://train-tracker-frontend.vercel.app' },
      apk: null,
    },
    content: {
      es: {
        title: 'TrainTracker',
        context: 'Proyecto personal',
        team: 'Individual',
        tagline:
          'Aplicación web full-stack para buscar y comprar viajes en tren, con API REST propia, autenticación JWT y validación de billetes mediante código QR.',
        summary: [
          'TrainTracker es una aplicación web full-stack para buscar y comprar viajes en tren. Desarrollé tanto el frontend completo como la API REST que lo alimenta.',
          'Los datos son simulados: una API sencilla genera estaciones, trenes y rutas, de forma que se pueden buscar viajes y comprar billetes como en un servicio real.',
        ],
        contribution: [
          'Es un proyecto desarrollado íntegramente por mí: la API REST con Java y Spring Boot y su base de datos PostgreSQL, el frontend con React, Vite y Tailwind, la contenerización con Docker y el despliegue remoto de las tres capas.',
        ],
        blocks: [
          {
            type: 'features',
            title: 'Funcionalidades por rol',
            items: [
              {
                title: 'Usuario',
                text: 'Busca viajes entre estaciones, compra billetes y consulta los billetes que ha comprado.',
              },
              {
                title: 'Administrador',
                text: 'Escanea el código QR de un billete y lo valida, marcándolo como escaneado.',
              },
            ],
          },
          {
            type: 'architecture',
            diagram: 'train',
            title: 'Arquitectura',
            caption:
              'Tres capas desplegadas por separado: el frontend en Vercel consume la API REST de Render, que guarda los datos en PostgreSQL alojado en Neon. La API se organiza en capas (controller, service y repository) y el esquema de la base de datos se versiona con Flyway.',
          },
          {
            type: 'note',
            text: 'La API está en el plan gratuito de Render: la primera petición tras un tiempo de inactividad puede tardar hasta unos 3 minutos. Mientras tanto, la web muestra una pantalla de espera y se recarga sola cuando el servidor responde.',
          },
          {
            type: 'note',
            text: 'Más detalles técnicos en el README del repositorio.',
            link: { label: 'Ver README', url: 'https://github.com/joseagim/train-tracker#readme' },
          },
        ],
        highlights: [
          'API REST con autenticación mediante JWT.',
          'Roles de usuario y administrador con funcionalidades diferenciadas.',
          'Validación de billetes por código QR: el administrador escanea el billete y lo marca como escaneado.',
          'Generación de datos simulados (estaciones, trenes y rutas) para poder buscar viajes y comprar billetes.',
          'Búsqueda de viajes que valida el orden de las estaciones y calcula la hora real en las paradas elegidas, con precio dinámico según distancia, hora y día de la semana.',
          'Compra de billetes segura ante concurrencia: bloqueo optimista (@Version) comprobado con un test de integración multihilo.',
          'Esquema de base de datos versionado con Flyway, documentación de la API con Swagger y tests con JUnit y Mockito.',
          'Contenerización con Docker y despliegue remoto de las tres capas: frontend en Vercel, backend en Render y base de datos en Neon.',
        ],
        learned: [
          // TODO: añadir aprendizajes (opcional)
        ],
      },
      en: {
        title: 'TrainTracker',
        context: 'Personal project',
        team: 'Solo project',
        tagline:
          'Full-stack web app to search for and book train journeys, with its own REST API, JWT authentication and QR-code ticket validation.',
        summary: [
          'TrainTracker is a full-stack web application for searching and booking train journeys. I built both the entire frontend and the REST API behind it.',
          'The data is simulated: a simple API generates stations, trains and routes, so you can search for journeys and buy tickets just like in a real service.',
        ],
        contribution: [
          'I built this project entirely on my own: the Java and Spring Boot REST API and its PostgreSQL database, the React, Vite and Tailwind frontend, containerisation with Docker and the remote deployment of all three layers.',
        ],
        blocks: [
          {
            type: 'features',
            title: 'Features by role',
            items: [
              { title: 'User', text: 'Searches for journeys between stations, buys tickets and checks the tickets they have purchased.' },
              { title: 'Administrator', text: "Scans a ticket's QR code and validates it, marking it as scanned." },
            ],
          },
          {
            type: 'architecture',
            diagram: 'train',
            title: 'Architecture',
            caption:
              'Three layers deployed separately: the Vercel frontend consumes the Render REST API, which stores its data in PostgreSQL hosted on Neon. The API is organised in layers (controller, service and repository) and the database schema is versioned with Flyway.',
          },
          {
            type: 'note',
            text: 'The API runs on Render’s free tier: the first request after a period of inactivity can take up to about 3 minutes. Meanwhile, the app shows a waiting screen and reloads by itself once the server responds.',
          },
          {
            type: 'note',
            text: 'More technical details in the repository README.',
            link: { label: 'Read the README', url: 'https://github.com/joseagim/train-tracker#readme' },
          },
        ],
        highlights: [
          'REST API secured with JWT authentication.',
          'User and administrator roles with distinct capabilities.',
          'QR-code ticket validation: the administrator scans a ticket and marks it as scanned.',
          'Simulated data generation (stations, trains and routes) to search for journeys and buy tickets.',
          'Trip search that validates station order and computes the real times at the chosen stops, with dynamic pricing by distance, time of day and day of the week.',
          'Concurrency-safe ticket purchase: optimistic locking (@Version) verified with a multi-threaded integration test.',
          'Database schema versioned with Flyway, API documented with Swagger and tested with JUnit and Mockito.',
          'Containerised with Docker, with all three layers deployed remotely: frontend on Vercel, backend on Render and database on Neon.',
        ],
        learned: [],
      },
    },
  },

  // ───────────────────────────────────────────────────────────── 3. Mapa de buses de Madrid
  {
    slug: 'mapa-buses-madrid',
    kind: 'personal',
    status: 'completed',
    badges: ['claude', 'deployed'], // 'claude' añade la etiqueta y el sello con el logo sobre la portada
    icon: BusFront,
    stack: ['JavaScript', 'Leaflet', 'OpenStreetMap', 'Python', 'HTML', 'CSS', 'GitHub Pages', 'Claude'],
    cover: '/projects/mapa-buses-madrid/cover.webp',
    galleryVariant: 'mixed', // capturas de escritorio y de móvil mezcladas
    gallery: [
      { src: '/projects/mapa-buses-madrid/1.webp', alt: { es: 'Cuatro líneas de EMT e interurbanos pintadas sobre el mapa', en: 'Four city and intercity lines drawn on the map' } },
      { src: '/projects/mapa-buses-madrid/2.webp', alt: { es: 'Ruta entre dos direcciones con tres alternativas', en: 'Route between two addresses with three options' } },
      { src: '/projects/mapa-buses-madrid/3.webp', alt: { es: 'Paradas y líneas a menos de 100 m de Plaza de Castilla', en: 'Stops and lines within 100 m of Plaza de Castilla' } },
      // TODO: añadir la captura desde el móvil
    ],
    links: {
      repos: [{ label: 'repo', url: 'https://github.com/joseagim/mapa-buses-madrid' }],
      demo: { label: 'demo', url: 'https://joseagim.github.io/mapa-buses-madrid/#m=13/40.4168/-3.7038' },
      apk: null,
    },
    content: {
      es: {
        title: 'Mapa de buses de Madrid',
        context: 'Proyecto personal para probar Claude Fable 5.2',
        team: 'Individual, desarrollado con Claude Fable 5.2',
        tagline:
          'Mapa interactivo de los autobuses de Madrid con buscador de rutas y paradas cercanas. Un proyecto personal hecho para probar Claude Fable 5.2.',
        summary: [
          'El plano del metro de Madrid se sigue muy bien: hay pocas líneas y cada una tiene su color. Con los autobuses no pasa lo mismo. Solo la EMT tiene unas 200 líneas, y a eso hay que sumar los interurbanos y los urbanos de cada municipio. ¿Ves pasar el 73 y no sabes qué recorrido hace? Esta web lo resuelve con un mapa interactivo para pintar líneas, calcular rutas y ver qué autobuses pasan cerca.',
          'Es un proyecto personal que hice para probar Claude Fable 5.2, el modelo de Anthropic, usando Claude Code. Está publicado en GitHub Pages y cualquiera puede usarlo.',
        ],
        contribution: [
          'La idea fue mía. Antes de implementar nada diseñamos bien la aplicación junto con Claude, y después Claude Fable 5.2 hizo el resto: el procesado de los datos, la web, las pruebas y la corrección de fallos.',
        ],
        contributionList: [
          'La idea y el problema que debía resolver.',
          'El diseño de la aplicación antes de implementarla, junto con Claude.',
          'La revisión del resultado y la decisión de qué publicar.',
          'Pruebas en la calle en casos reales, donde funciona bien.',
        ],
        blocks: [
          {
            type: 'featureGroups',
            title: 'Funcionalidades',
            groups: [
              {
                name: 'Líneas',
                items: [
                  { title: 'Pintar líneas', text: 'Marca las que quieras y se dibujan por sus calles reales, cada una con su color: ida, vuelta o ambas.' },
                  { title: 'Desde una parada', text: 'Elige una parada, mira qué líneas pasan y píntalas en el mapa.' },
                  { title: 'Transbordos', text: 'Con varias líneas marcadas se resaltan las paradas donde se puede cambiar de una a otra.' },
                ],
              },
              {
                name: 'Ruta',
                items: [
                  { title: 'Origen y destino libres', text: 'Una parada, una dirección o lugar, tu ubicación o un punto del mapa.' },
                  { title: 'Las 3 mejores opciones', text: 'Qué buses coger, dónde subir y bajar, cuándo hacer transbordo y el tiempo total.' },
                  { title: 'Ir andando', text: 'Si compensa ir a pie, también lo ofrece.' },
                ],
              },
              {
                name: 'Cerca',
                items: [
                  { title: 'Un punto y un radio', text: 'Toca cualquier punto y elige un radio de hasta 1 km.' },
                  { title: 'Líneas que pasan', text: 'Muestra las paradas del radio y todas sus líneas, para pintarlas una a una o todas a la vez.' },
                ],
              },
            ],
          },
          {
            type: 'phases',
            title: 'Cómo se usa',
            items: [
              { title: 'Elige las redes', text: 'En el selector «Redes» decides si ver la EMT, los interurbanos y los urbanos de otros municipios.' },
              { title: 'Pinta líneas', text: 'En «Líneas», busca por número, nombre o municipio y márcalas para verlas en el mapa.' },
              { title: 'Calcula una ruta', text: 'En «Ruta», indica origen, destino y hora de salida, y compara las alternativas.' },
              { title: 'Mira qué hay cerca', text: 'En «Cerca», toca un punto del mapa y ajusta el radio.' },
            ],
          },
          {
            type: 'text',
            title: 'Algoritmo de rutas',
            paragraphs: [
              'Las rutas se calculan con RAPTOR, un algoritmo para transporte público que trabaja por rondas: en la ronda k obtiene la llegada más temprana a cada parada usando como mucho k autobuses. Todo ocurre en el navegador, sin servidor, y con las tres redes (12.800 paradas y 2.600 recorridos) una consulta tarda entre 10 y 300 ms.',
              'Para ofrecer alternativas que sean distintas de verdad, se repite la búsqueda vetando las líneas de la mejor ruta y se eligen las de menor coste, que tiene en cuenta el tiempo, los transbordos y lo que hay que andar. En los interurbanos usa el horario oficial y en la EMT estima la espera a partir de la frecuencia.',
            ],
          },
          {
            type: 'architecture',
            diagram: 'busmap',
            title: 'Arquitectura',
            caption:
              'Una web estática sin servidor: un script de Python convierte los GTFS oficiales en ficheros JSON pequeños, que el navegador descarga solo cuando los necesita.',
          },
          {
            type: 'note',
            text: 'Web no oficial, sin relación con la EMT ni con el CRTM. Datos: Powered by EMT de Madrid y Powered by CRTM (GTFS oficiales). Mapa y recorridos reconstruidos: © colaboradores de OpenStreetMap.',
            link: { label: 'Créditos y licencias', url: 'https://github.com/joseagim/mapa-buses-madrid#datos-créditos-y-licencias' },
          },
        ],
        highlights: [
          'EMT, interurbanos y urbanos de otros municipios en un mismo mapa.',
          'Buscador de rutas con RAPTOR ejecutado íntegramente en el navegador.',
          'GTFS oficiales procesados con Python y servidos por partes: se puede usar con unos 90 KB iniciales.',
          'Recorridos que faltaban en los datos oficiales reconstruidos con OpenStreetMap.',
          'Enlaces compartibles y diseño adaptado a móvil.',
          'Probada en la calle en casos reales.',
          'Desarrollada para probar Claude Fable 5.2.',
        ],
        learned: [],
      },
      en: {
        title: 'Madrid Bus Map',
        context: 'Personal project to try out Claude Fable 5.2',
        team: 'Solo project, built with Claude Fable 5.2',
        tagline:
          'Interactive map of Madrid’s buses with a route planner and nearby stops. A personal project built to try out Claude Fable 5.2.',
        summary: [
          'Madrid’s metro map is easy to follow: there are few lines and each has its own colour. Buses are another story. The city operator (EMT) alone runs around 200 lines, and on top of that there are intercity buses and each town’s own services. Ever seen the 73 go by without knowing where it goes? This website solves that with an interactive map to draw lines, plan routes and see which buses stop nearby.',
          'It’s a personal project I built to try out Claude Fable 5.2, Anthropic’s model, using Claude Code. It’s published on GitHub Pages and anyone can use it.',
        ],
        contribution: [
          'The idea was mine. Before implementing anything we designed the application thoroughly together with Claude, and then Claude Fable 5.2 did the rest: data processing, the website, testing and bug fixing.',
        ],
        contributionList: [
          'The idea and the problem it had to solve.',
          'Designing the application with Claude before implementation.',
          'Reviewing the result and deciding what to publish.',
          'Testing it out on the street in real situations, where it works well.',
        ],
        blocks: [
          {
            type: 'featureGroups',
            title: 'Features',
            groups: [
              {
                name: 'Lines',
                items: [
                  { title: 'Draw lines', text: 'Pick any lines and they are drawn along their real streets, each in its own colour: outbound, return or both.' },
                  { title: 'From a stop', text: 'Choose a stop, see which lines serve it and draw them on the map.' },
                  { title: 'Transfers', text: 'With several lines selected, the stops where you can switch between them are highlighted.' },
                ],
              },
              {
                name: 'Route',
                items: [
                  { title: 'Any origin and destination', text: 'A stop, an address or place, your location or a point on the map.' },
                  { title: 'The 3 best options', text: 'Which buses to take, where to get on and off, when to transfer and the total time.' },
                  { title: 'Walking', text: 'If walking is worth it, it offers that too.' },
                ],
              },
              {
                name: 'Nearby',
                items: [
                  { title: 'A point and a radius', text: 'Tap anywhere and choose a radius of up to 1 km.' },
                  { title: 'Lines passing by', text: 'Shows the stops inside the radius and all their lines, to draw one by one or all at once.' },
                ],
              },
            ],
          },
          {
            type: 'phases',
            title: 'How to use it',
            items: [
              { title: 'Choose networks', text: 'The network selector sets whether to show EMT, intercity and other towns’ buses.' },
              { title: 'Draw lines', text: 'Under “Líneas”, search by number, name or town and select lines to see them on the map.' },
              { title: 'Plan a route', text: 'Under “Ruta”, set origin, destination and departure time, then compare the options.' },
              { title: 'See what’s nearby', text: 'Under “Cerca”, tap a point on the map and adjust the radius.' },
            ],
          },
          {
            type: 'text',
            title: 'Routing algorithm',
            paragraphs: [
              'Routes are computed with RAPTOR, a public transport algorithm that works in rounds: in round k it finds the earliest arrival at every stop using at most k buses. Everything runs in the browser, with no server, and across the three networks (12,800 stops and 2,600 route patterns) a query takes between 10 and 300 ms.',
              'To offer genuinely different alternatives, the search is repeated while excluding the lines of the best route, and the lowest-cost options are kept, weighing time, transfers and walking. Intercity buses use the official timetable, while EMT waiting times are estimated from service frequency.',
            ],
          },
          {
            type: 'architecture',
            diagram: 'busmap',
            title: 'Architecture',
            caption:
              'A static website with no server: a Python script turns the official GTFS feeds into small JSON files that the browser downloads only when needed.',
          },
          {
            type: 'note',
            text: 'Unofficial website, not affiliated with EMT or CRTM. Data: Powered by EMT de Madrid and Powered by CRTM (official GTFS feeds). Map and rebuilt routes: © OpenStreetMap contributors. The app’s interface is in Spanish.',
            link: { label: 'Credits and licences', url: 'https://github.com/joseagim/mapa-buses-madrid#datos-créditos-y-licencias' },
          },
        ],
        highlights: [
          'EMT, intercity and other towns’ buses on a single map.',
          'RAPTOR route planner running entirely in the browser.',
          'Official GTFS feeds processed with Python and served in pieces: usable after about 90 KB.',
          'Routes missing from the official data rebuilt with OpenStreetMap.',
          'Shareable links and a mobile-friendly design.',
          'Tested out on the street in real situations.',
          'Built to try out Claude Fable 5.2.',
        ],
        learned: [],
      },
    },
  },

  // ───────────────────────────────────────────────────────────── 4. Guess Song
  {
    slug: 'guess-song',
    kind: 'personal',
    status: 'inProgress',
    badges: ['inProgress', 'claudeOpus'], // 'claudeOpus' añade la etiqueta y el sello con el logo sobre la portada
    icon: Headphones,
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Zustand', 'Spotify SDK', 'Deezer API', 'Claude'],
    // portada provisional (título + reproductor decorativo); se puede sustituir por otra imagen
    cover: '/projects/guess-song/cover.webp',
    galleryVariant: 'mixed',
    gallery: [
      { src: '/projects/guess-song/1.webp', alt: { es: 'Partida Classic con la primera pista de 0,5 s y la caja de respuesta', en: 'Classic game with the first 0.5 s hint and the answer box' } },
      { src: '/projects/guess-song/2.webp', alt: { es: 'Canción revelada tras acertar, con los puntos obtenidos', en: 'Song revealed after a correct guess, with the points earned' } },
      { src: '/projects/guess-song/3.webp', alt: { es: 'Resumen de fin de partida con la puntuación y el récord', en: 'End-of-game summary with the score and the new record' } },
      { src: '/projects/guess-song/4.webp', alt: { es: 'Pasapalabra: el rosco de la A a la Z al acabarse el tiempo', en: 'Pasapalabra: the A–Z rosco when time runs out' } },
    ],
    links: {
      repos: [{ label: 'repo', url: 'https://github.com/joseagim/spotify-guess-song' }],
      demo: null, // no está desplegado: la integración con Spotify solo puede usarse en local
      apk: null,
    },
    content: {
      es: {
        title: 'Guess Song',
        context: 'Proyecto personal · título provisional',
        team: 'Individual, desarrollado con Claude Opus 5.5',
        tagline:
          'Juego web para adivinar canciones a partir de fragmentos de audio muy cortos, con tus propias playlists de Spotify o con música de Deezer. En desarrollo.',
        summary: [
          'Cuando escucho música me gusta oír los primeros segundos de una canción y adivinarla. Se me daba bien y rápido, y cuando quedaba con amigos acabábamos jugando a eso, así que siempre quise hacer un juego así. Guess Song lo convierte en una web: suena un fragmento diminuto, desde 0,5 segundos, y hay que acertar qué canción es.',
          'Puedes jugar con tus propias playlists de Spotify o con cualquier artista, playlist, álbum o lista de éxitos de Deezer. Es un proyecto personal en desarrollo que estoy haciendo con Claude Opus 5.5. La interfaz es provisional y cambiará, y el nombre también.',
        ],
        summaryNote:
          'Solo funciona en local: la política de desarrolladores de Spotify no permite juegos sobre su plataforma, así que no está desplegado y no hay demo.',
        contribution: [
          'La idea fue mía. La especificación completa, con los modos, las reglas, los motores de audio y las decisiones, la fuimos definiendo juntos antes de programar, y después Claude Opus 5.5 implementó el proyecto por hitos.',
        ],
        contributionList: [
          'La idea, que sale de jugar a adivinar canciones con amigos.',
          'La especificación y las decisiones de diseño, que voy ajustando con mi feedback.',
          'Decidir qué se construye en cada hito.',
          'Las pruebas manuales del audio y de la conexión con Spotify, que la IA no puede hacer.',
        ],
        blocks: [
          {
            type: 'featureGroups',
            title: 'Modos de juego',
            groups: [
              {
                name: 'Classic',
                items: [
                  { title: 'Partidas de 5, 10 o infinitas', text: 'Empiezas con un fragmento de 0,5 s y vas desbloqueando pistas más largas.' },
                  { title: 'Muerte súbita', text: 'Opcional: la partida acaba en el primer fallo.' },
                ],
              },
              {
                name: 'Pasapalabra',
                items: [
                  { title: 'Un rosco de la A a la Z', text: 'Una canción por letra, cuyo título empieza por ella, contra el reloj.' },
                  { title: 'Pasapalabra', text: 'Puedes dejar una letra para la siguiente vuelta.' },
                ],
              },
              {
                name: 'Diaria',
                items: [
                  { title: 'Una canción por categoría', text: 'Cada día hay una nueva en Top hits, Pop, Rap, Rock y más.' },
                  { title: 'Resultado para compartir', text: 'Con estadísticas y rachas por categoría.' },
                ],
              },
            ],
          },
          {
            type: 'text',
            title: 'Cómo funciona',
            paragraphs: [
              'Cada fragmento lo reproduce un motor de audio, y el juego solo habla con una interfaz común, así que los motores son intercambiables. Hay dos: el de Spotify usa su reproductor web y suena la canción real, con su verdadera intro, y el de Deezer usa la previsualización de 30 segundos, de la que corta fragmentos exactos al instante.',
              'En modo Automático, que es el que viene por defecto, los fragmentos que empiezan desde el principio usan Spotify, para oír la intro de verdad, y los aleatorios usan Deezer, que es exacto y casi instantáneo. Si una canción no está en un motor, se usa el otro, buscándola por su código ISRC o por título y artista.',
              'Para que no haya esperas, el juego va preparando las siguientes canciones mientras juegas. Deezer puede precargar varias a la vez, pero el reproductor de Spotify solo carga una, así que la siguiente se carga entre ronda y ronda.',
            ],
          },
          {
            type: 'phases',
            title: 'Cómo se juega',
            items: [
              { title: 'Elige las canciones', text: 'Importa tus playlists de Spotify o busca un artista, álbum, playlist o lista de éxitos de Deezer.' },
              { title: 'Escucha el fragmento', text: 'Empieza con 0,5 segundos. Si fallas o saltas, se desbloquea una pista más larga. Las cinco pistas por defecto son 0,5, 1, 2, 3 y 5 s.' },
              { title: 'Adivina', text: 'Escribe y elige entre las sugerencias del catálogo completo: verde si aciertas, amarillo si es otra versión y rojo si fallas.' },
              { title: 'Suma puntos', text: 'Cuantas menos pistas necesites, más puntos: de 100 a 20 con la escalera por defecto.' },
            ],
          },
          {
            type: 'architecture',
            diagram: 'guesssong',
            title: 'Arquitectura',
            caption:
              'No hay servidor: el navegador habla con Spotify, que inicia sesión con PKCE, y con Deezer a través del proxy del servidor de desarrollo. El juego solo conoce la interfaz AudioEngine.',
          },
          {
            type: 'note',
            text: 'El motor de Spotify necesita una cuenta Premium y un navegador de escritorio. Con el motor de Deezer no hace falta iniciar sesión.',
          },
        ],
        highlights: [
          'Dos motores de audio intercambiables detrás de una misma interfaz, con modo Automático.',
          'Cinco pistas por defecto (0,5, 1, 2, 3 y 5 s) con fragmentos exactos: Deezer con Web Audio, y Spotify con la intro real y precarga para evitar esperas.',
          'Respuestas correctas, parciales (otra versión: remix, directo…) o incorrectas, gracias a la normalización de títulos y artistas.',
          'Importación de playlists de Spotify con inicio de sesión PKCE en el navegador, búsqueda en Deezer e importación de CSV, con las listas guardadas en IndexedDB.',
          'Récords por lista y modo, y estadísticas y rachas en la canción diaria.',
          'Disponible en español e inglés, con pruebas unitarias de la lógica del juego.',
          'Desarrollado por hitos, con especificación previa y una revisión independiente en cada uno.',
        ],
        learned: [],
      },
      en: {
        title: 'Guess Song',
        context: 'Personal project · working title',
        team: 'Solo project, built with Claude Opus 5.5',
        tagline:
          'Web game to guess songs from tiny audio fragments, using your own Spotify playlists or music from Deezer. Work in progress.',
        summary: [
          'When I listen to music I like to hear the first few seconds of a song and guess it. I was good and fast at it, and whenever I met up with friends we ended up playing exactly that, so I always wanted to build a game like this. Guess Song turns it into a website: a tiny fragment plays, from 0.5 seconds, and you have to work out which song it is.',
          'You can play with your own Spotify playlists or with any artist, playlist, album or chart from Deezer. It’s a personal project in progress, which I’m building with Claude Opus 5.5. The interface is a placeholder and will change, and so will the name.',
        ],
        summaryNote:
          'It only runs locally: Spotify’s developer policy doesn’t allow games built on its platform, so it isn’t deployed and there is no demo.',
        contribution: [
          'The idea was mine. We defined the full specification, with the modes, rules, audio engines and decisions, together before writing any code, and then Claude Opus 5.5 implemented the project milestone by milestone.',
        ],
        contributionList: [
          'The idea, which comes from playing guess-the-song with friends.',
          'The specification and design decisions, which I keep refining with my feedback.',
          'Deciding what gets built in each milestone.',
          'Manual testing of the audio and the Spotify connection, which the AI can’t do.',
        ],
        blocks: [
          {
            type: 'featureGroups',
            title: 'Game modes',
            groups: [
              {
                name: 'Classic',
                items: [
                  { title: '5, 10 or endless songs', text: 'You start with a 0.5 s fragment and unlock longer hints as you go.' },
                  { title: 'Sudden death', text: 'Optional: the game ends at the first miss.' },
                ],
              },
              {
                name: 'Pasapalabra',
                items: [
                  { title: 'An A–Z rosco', text: 'One song per letter, whose title starts with it, against the clock.' },
                  { title: 'Pasapalabra', text: 'You can leave a letter for the next lap.' },
                ],
              },
              {
                name: 'Daily',
                items: [
                  { title: 'One song per category', text: 'A new one every day in Top hits, Pop, Rap, Rock and more.' },
                  { title: 'Shareable result', text: 'With stats and streaks per category.' },
                ],
              },
            ],
          },
          {
            type: 'text',
            title: 'How it works',
            paragraphs: [
              'Every fragment is played by an audio engine, and the game only talks to a common interface, so the engines are interchangeable. There are two: the Spotify one uses its web player and plays the real song with its true intro, while the Deezer one uses the 30-second preview, from which it cuts exact fragments instantly.',
              'In Automatic mode, the default, fragments that start from the beginning use Spotify, to hear the real intro, and random ones use Deezer, which is exact and nearly instant. If a song isn’t available on one engine, the other is used, finding it by its ISRC code or by title and artist.',
              'To avoid waiting, the game prepares the next songs while you play. Deezer can preload several at once, but Spotify’s player only loads one, so the next song is loaded between rounds.',
            ],
          },
          {
            type: 'phases',
            title: 'How to play',
            items: [
              { title: 'Pick the songs', text: 'Import your Spotify playlists or search for a Deezer artist, album, playlist or chart.' },
              { title: 'Listen to the fragment', text: 'It starts at 0.5 seconds. If you miss or skip, a longer hint unlocks. The five default hints are 0.5, 1, 2, 3 and 5 s.' },
              { title: 'Guess', text: 'Type and choose from the full-catalogue suggestions: green if you’re right, yellow if it’s another version and red if you miss.' },
              { title: 'Score points', text: 'The fewer hints you need, the more points: from 100 down to 20 with the default ladder.' },
            ],
          },
          {
            type: 'architecture',
            diagram: 'guesssong',
            title: 'Architecture',
            caption:
              'There is no server: the browser talks to Spotify, signing in with PKCE, and to Deezer through the development server’s proxy. The game only knows the AudioEngine interface.',
          },
          {
            type: 'note',
            text: 'The Spotify engine needs a Premium account and a desktop browser. The Deezer engine needs no login.',
          },
        ],
        highlights: [
          'Two interchangeable audio engines behind a single interface, with an Automatic mode.',
          'Five default hints (0.5, 1, 2, 3 and 5 s) with exact fragments: Deezer with Web Audio, and Spotify with the real intro and preloading to avoid waiting.',
          'Correct, partial (another version: remix, live…) or wrong answers, thanks to title and artist normalisation.',
          'Spotify playlist import with PKCE sign-in in the browser, Deezer search and CSV import, with lists stored in IndexedDB.',
          'Records per list and mode, plus stats and streaks in the daily song.',
          'Available in Spanish and English, with unit tests for the game logic.',
          'Built milestone by milestone, with a prior specification and an independent review at each one.',
        ],
        learned: [],
      },
    },
  },

  // ───────────────────────────────────────────────────────────── 5. SmartCook
  {
    slug: 'smartcook',
    kind: 'academic',
    status: 'completed',
    badges: ['award'],
    icon: ChefHat,
    stack: ['Python', 'Flask', 'MongoDB', 'React', 'Vite', 'Tailwind', 'Capacitor'],
    cover: '/projects/smartcook/cover.webp',
    galleryVariant: 'phone', // capturas de móvil (verticales)
    gallery: [
      { src: '/projects/smartcook/1.webp', alt: { es: 'Menú del mes con las comidas y cenas de cada día', en: 'Monthly menu with each day’s lunch and dinner' } },
      { src: '/projects/smartcook/2.webp', alt: { es: 'Detalle de una receta con ingredientes y duración', en: 'Recipe detail with ingredients and cooking time' } },
      { src: '/projects/smartcook/3.webp', alt: { es: 'Lista de la compra con ingredientes marcables', en: 'Shopping list with checkable ingredients' } },
      { src: '/projects/smartcook/4.webp', alt: { es: 'Configuración del horario para cocinar', en: 'Cooking schedule settings' } },
    ],
    links: {
      // El código está en la rama DEV (la rama main solo contiene el README)
      repos: [{ label: 'repo', url: 'https://github.com/croquetas-coquetas/app/tree/DEV' }],
      demo: null,
      apk: null,
    },
    content: {
      es: {
        title: 'SmartCook',
        context: 'Asignatura Gestión de Proyectos Software · UCM',
        team: 'Equipo de 10 personas',
        tagline:
          'Aplicación móvil para planificar las comidas de la semana. MVP desarrollado con Scrum por un equipo de 10 personas y ganador del Premio al Talento UCM FDI.',
        summary: [
          'SmartCook es una aplicación móvil para planificar las comidas de la semana. La desarrollamos un equipo de 10 personas en la asignatura Gestión de Proyectos Software de la Universidad Complutense de Madrid.',
          'Trabajamos con Scrum, con reunión de planificación, reuniones diarias, revisión y retrospectiva en cada sprint, y tras dos sprints entregamos un MVP funcional.',
        ],
        // Nota bajo el resumen (opcional)
        summaryNote: 'Actualmente la API no está desplegada: terminó el plan de alojamiento en el que estaba.',
        contribution: [
          'Formé parte del equipo de desarrollo, trabajando principalmente en el backend. En concreto, me encargué del algoritmo de búsqueda de recetas.',
        ],
        blocks: [
          {
            type: 'recognition',
            title: 'Reconocimiento',
            heading: 'Premio al Talento UCM FDI',
            text: 'De los 7 proyectos realizados en la asignatura, SmartCook destacó sobre el resto. Como premio, el grupo recibió un diploma firmado por el rector.',
          },
          {
            type: 'methodology',
            title: 'Gestión y metodología',
            intro:
              'La gestión del proyecto fue tan importante como el desarrollo. Trabajamos con Scrum de principio a fin.',
            roles: {
              text: 'Éramos 10 personas y repartimos los roles de Scrum: un Product Owner, un Scrum Master y el resto, el equipo de desarrollo, al que yo pertenecí. Así aprendimos a entender cómo funciona cada rol.',
              mineLabel: 'Mi rol',
              items: [
                { name: 'Product Owner', count: '1 persona' },
                { name: 'Scrum Master', count: '1 persona' },
                { name: 'Equipo de desarrollo', count: '8 personas', mine: true },
              ],
            },
            practices: [
              { title: 'Scrum', text: 'Marco ágil para organizar el trabajo en sprints.' },
              { title: 'Mapa de historias de usuario', text: 'Story map para organizar y priorizar las funcionalidades.' },
              { title: 'Jira', text: 'Gestión del sprint backlog y seguimiento de las tareas.' },
              { title: 'Team building', text: 'Dinámicas de equipo entre todos los miembros del grupo.' },
            ],
            sprintLabel: 'Sprint',
            sprints: 2,
            ceremonies: ['Planificación', 'Reuniones diarias', 'Revisión', 'Retrospectiva'],
            ceremoniesCaption: 'Ceremonias realizadas en cada sprint',
          },
          {
            type: 'architecture',
            diagram: 'smartcook',
            title: 'Arquitectura',
            caption:
              'La app (React, empaquetada para Android con Capacitor) consume una API en Flask que genera la planificación semanal y obtiene recetas e ingredientes de MongoDB. El servidor y la app Android se validan con integración continua en GitHub Actions.',
          },
        ],
        highlights: [
          'MVP funcional entregado en dos sprints.',
          'Desarrollo del algoritmo de búsqueda de recetas en el backend.',
          'Trabajo en un equipo de 10 personas con Scrum, story map y Jira.',
          'Algoritmo de planificación semanal en el backend: genera 7 días (14 comidas) cumpliendo cuotas nutricionales por grupo de alimentos, con ventana deslizante y puntuación, y sin repetir recetas de los últimos 14 días.',
          'App móvil empaquetada como APK de Android con Capacitor a partir del frontend web.',
          'Pruebas de unidad, integración, sistema y aceptación documentadas por historia de usuario, e integración continua con GitHub Actions.',
          'Premio al Talento UCM FDI: el proyecto más destacado de los 7 de la asignatura.',
        ],
        learned: [
          // TODO: añadir aprendizajes (opcional)
        ],
      },
      en: {
        title: 'SmartCook',
        context: 'Software Project Management course · UCM',
        team: 'Team of 10',
        tagline:
          'Mobile app for planning your weekly meals. An MVP built with Scrum by a team of 10 and winner of the UCM FDI Talent Award.',
        summary: [
          'SmartCook is a mobile app for planning your meals for the week. We built it as a team of 10 for the Software Project Management course at Complutense University of Madrid.',
          'We worked with Scrum, holding a planning meeting, daily stand-ups, a review and a retrospective in every sprint, and after two sprints we delivered a working MVP.',
        ],
        summaryNote: 'The API is currently not deployed: the hosting plan it was running on has ended.',
        contribution: [
          'I was part of the development team, working mainly on the backend. Specifically, I was in charge of the recipe search algorithm.',
        ],
        blocks: [
          {
            type: 'recognition',
            title: 'Recognition',
            heading: 'UCM FDI Talent Award',
            text: 'Out of the 7 projects developed in the course, SmartCook stood out from the rest. As a prize, the team received a diploma signed by the university rector.',
          },
          {
            type: 'methodology',
            title: 'Management & methodology',
            intro:
              'Managing the project mattered as much as building it. We followed Scrum from start to finish.',
            roles: {
              text: 'There were 10 of us and we split the Scrum roles: one Product Owner, one Scrum Master and the rest, the development team, which I was part of. This is how we learned to understand how each role works.',
              mineLabel: 'My role',
              items: [
                { name: 'Product Owner', count: '1 person' },
                { name: 'Scrum Master', count: '1 person' },
                { name: 'Development team', count: '8 people', mine: true },
              ],
            },
            practices: [
              { title: 'Scrum', text: 'Agile framework to organise the work into sprints.' },
              { title: 'User story map', text: 'Story map to organise and prioritise features.' },
              { title: 'Jira', text: 'Sprint backlog management and task tracking.' },
              { title: 'Team building', text: 'Team-building activities with the whole group.' },
            ],
            sprintLabel: 'Sprint',
            sprints: 2,
            ceremonies: ['Planning', 'Daily stand-ups', 'Review', 'Retrospective'],
            ceremoniesCaption: 'Ceremonies held in every sprint',
          },
          {
            type: 'architecture',
            diagram: 'smartcook',
            title: 'Architecture',
            caption:
              'The app (React, packaged for Android with Capacitor) consumes a Flask API that generates the weekly plan and reads recipes and ingredients from MongoDB. The server and the Android app are validated with continuous integration on GitHub Actions.',
          },
        ],
        highlights: [
          'Working MVP delivered in two sprints.',
          'Developed the recipe search algorithm on the backend.',
          'Teamwork in a 10-person team using Scrum, a story map and Jira.',
          'Weekly planning algorithm on the backend: generates 7 days (14 meals) while meeting nutritional quotas per food group, using a sliding window and scoring, and never repeating recipes from the last 14 days.',
          'Mobile app packaged as an Android APK with Capacitor from the web frontend.',
          'Unit, integration, system and acceptance tests documented per user story, plus continuous integration with GitHub Actions.',
          'UCM FDI Talent Award: the standout project among the 7 developed in the course.',
        ],
        learned: [],
      },
    },
  },

  // ───────────────────────────────────────────────────────────── 6. Band Souls
  {
    slug: 'band-souls',
    kind: 'academic',
    status: 'completed',
    badges: ['deployed'],
    icon: Guitar,
    stack: ['HTML', 'JavaScript', 'Phaser'],
    cover: '/projects/band-souls/cover.webp',
    galleryVariant: 'game', // capturas de juego en 16:9
    gallery: [
      { src: '/projects/band-souls/1.webp', alt: { es: 'Pantalla de título del juego', en: 'Game title screen' } },
      { src: '/projects/band-souls/2.webp', alt: { es: 'Combate contra una oleada de enemigos en la calle', en: 'Fighting a wave of enemies in the street' } },
      { src: '/projects/band-souls/3.webp', alt: { es: 'Tienda para comprar consumibles y mejorar las armas', en: 'Shop to buy consumables and upgrade weapons' } },
      { src: '/projects/band-souls/4.webp', alt: { es: 'Combate contra un boss', en: 'Boss fight' } },
      { src: '/projects/band-souls/5.webp', alt: { es: 'Oleada en el bosque con varios tipos de enemigos', en: 'Wave in the forest with several enemy types' } },
      { src: '/projects/band-souls/6.webp', alt: { es: 'Pantalla de Game Over', en: 'Game Over screen' } },
    ],
    links: {
      repos: [{ label: 'repo', url: 'https://github.com/joseagim/BandSouls_DVI' }],
      // URL de GitHub Pages configurada en el repositorio
      demo: { label: 'play', url: 'https://joseagim.github.io/BandSouls_DVI/' },
      apk: null,
    },
    content: {
      es: {
        title: 'Band Souls',
        context: 'Asignatura Desarrollo de Videojuegos Web · UCM',
        team: 'Equipo de 5 personas',
        tagline:
          'Videojuego 2D de combate por oleadas para navegador, desarrollado con Phaser tras una fase inicial de diseño del juego.',
        summary: [
          'Band Souls es un videojuego 2D de combate por oleadas que se juega directamente en el navegador. Lo desarrollamos un equipo de 5 personas en la asignatura Desarrollo de Videojuegos Web, con HTML, JavaScript y Phaser.',
          'Antes de programar dedicamos una fase inicial al diseño del juego. El resultado está desplegado en GitHub Pages y se puede jugar online.',
        ],
        contribution: [
          'Fui programador del equipo y participé tanto en la implementación como en el arte del juego. Esto es lo que hice:',
        ],
        contributionList: [
          'Arte base de Laude, el protagonista.',
          'Sistema de spawner y oleadas configurable.',
          'Assets, ataque básico y ultimate del teclado.',
          'Arte y ataques del boss Beethoven.',
        ],
        blocks: [
          {
            type: 'text',
            beforeContribution: true, // se muestra antes de "Mi aportación"
            title: 'Historia',
            paragraphs: [
              'El protagonista es Laude, guitarrista de una banda que ha sufrido un accidente del que es el único superviviente. Debe luchar contra oleadas de enemigos usando como armas los instrumentos del resto de su banda, y enfrentarse a los bosses.',
            ],
          },
          {
            type: 'tags',
            title: 'Diseño previo al desarrollo',
            text: 'Antes de escribir código diseñamos cómo se vería el juego y cuáles serían sus mecánicas y dinámicas, desde el personaje principal y el mapa hasta las armas.',
            tags: ['Personaje principal', 'Mapa', 'Armas', 'Mecánicas', 'Dinámicas', 'Aspecto visual'],
            link: {
              label: 'Ver el documento de diseño (GDD)',
              url: 'https://github.com/joseagim/BandSouls_DVI/blob/main/GDD.markdown',
            },
          },
        ],
        highlights: [
          'Fase de diseño del videojuego previa al desarrollo: aspecto visual, mecánicas y dinámicas.',
          'Combate por oleadas con bosses y armas basadas en instrumentos musicales.',
          'Sistema de progresión: subida de nivel, consumibles y mejora de armas.',
          'Desplegado en GitHub Pages y jugable desde el navegador.',
          'Desarrollo en un equipo de 5 personas.',
        ],
        learned: [
          // TODO: añadir aprendizajes (opcional)
        ],
      },
      en: {
        title: 'Band Souls',
        context: 'Web Game Development course · UCM',
        team: 'Team of 5',
        tagline: 'A 2D wave-based combat game for the browser, built with Phaser after a dedicated game design phase.',
        summary: [
          'Band Souls is a 2D wave-based combat game that runs right in the browser. We built it as a team of 5 for the Web Game Development course, using HTML, JavaScript and Phaser.',
          'Before writing any code, we spent an initial phase designing the game. The result is deployed on GitHub Pages and can be played online.',
        ],
        contribution: [
          'I was a programmer on the team and took part in both the implementation and the art of the game. This is what I did:',
        ],
        contributionList: [
          'Base art for Laude, the main character.',
          'Configurable spawner and wave system.',
          'Assets, basic attack and ultimate for the keyboard.',
          'Art and attacks for the Beethoven boss.',
        ],
        blocks: [
          {
            type: 'text',
            beforeContribution: true,
            title: 'Story',
            paragraphs: [
              'The main character is Laude, a guitarist whose band has suffered an accident that only he survived. He has to fight off waves of enemies using his bandmates’ instruments as weapons, and take on the bosses.',
            ],
          },
          {
            type: 'tags',
            title: 'Design before development',
            text: 'Before writing any code, we designed how the game would look and defined its mechanics and dynamics, from the main character and the map to the weapons.',
            tags: ['Main character', 'Map', 'Weapons', 'Mechanics', 'Dynamics', 'Look & feel'],
            link: {
              label: 'Read the game design document (GDD)',
              url: 'https://github.com/joseagim/BandSouls_DVI/blob/main/GDD.markdown',
            },
          },
        ],
        highlights: [
          'Game design phase ahead of development: look and feel, mechanics and dynamics.',
          'Wave-based combat with bosses and weapons based on musical instruments.',
          'Progression system: levelling up, consumables and weapon upgrades.',
          'Deployed on GitHub Pages and playable in the browser.',
          'Developed in a team of 5.',
        ],
        learned: [],
      },
    },
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}

export function getAdjacentProjects(slug) {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return { prev: projects[i - 1] ?? null, next: projects[i + 1] ?? null }
}
