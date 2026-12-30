export const portfolio = {
  "links": {
    "linkedin": "https://www.linkedin.com/in/leandro-laiker-3681b1309",
    "github": "https://github.com/leandrolaiker",
    "email": "leandroignaciolaiker@gmail.com",
    "cv": ""
  },
  "projects": [
    {
      "id": "mips",
      "page": "mips.html",
      "title": "MIPS",
      "description": "MIPS es una muñequera inteligente preventiva y señalizadora, desarrollada como prototipo educativo. Integra sensores biométricos para registrar distintos parámetros y comunica las lecturas mediante señales visuales y sonoras.",
      "discipline": "Electrónica y tecnología wearable",
      "context": "MIPS nació como proyecto final de la Tecnicatura en Electrónica. El prototipo combina instrumentación, programación y diseño de producto en un dispositivo portátil.",
      "technologies": [
        "C++",
        "Arduino",
        "Python",
        "Flask",
        "HTML5",
        "CSS3",
        "JavaScript",
        "MQTT",
        "Proteus"
      ],
      "knowledge": [
        "Desarrollo de firmware",
        "Programación de microcontroladores",
        "Integración IoT",
        "Diseño e impresión 3D",
        "Diseño de circuitos electrónicos"
      ],
      "stackNote": "Del circuito a la pantalla. Proteus y Arduino cubren la parte electrónica. MQTT conecta las lecturas con la capa de software y Flask sirve la interfaz web.",
      "contextDetail": "El desafío fue integrar los sensores y los mecanismos de señalización en una muñequera, con especial atención a que sus indicadores fueran accesibles y fáciles de interpretar.",
      "github": "",
      "url": ""
    },
    {
      "id": "lev-ics",
      "page": "lev-ics.html",
      "title": "LEV-ICS",
      "description": "LEV-ICS es un laboratorio de simulación de ciberseguridad industrial diseñado para explorar escenarios de ataque en entornos IT/OT.",
      "discipline": "Ciberseguridad industrial",
      "context": "Durante mi pasantía en Levex trabajé en un laboratorio de ciberseguridad industrial. Los ejercicios simulan ataques sobre un entorno de AVEVA para observar cómo responde la defensa.",
      "technologies": [
        "Kaspersky ICS",
        "AVEVA",
        "VMware Workstation",
        "PowerShell",
        "Linux",
        "Bash",
        "Python"
      ],
      "knowledge": [
        "Diseño y desarrollo de pantallas SCADA",
        "Virtualización",
        "Gestión de sistemas de ciberseguridad industrial",
        "Desarrollo de malware de pruebas",
        "Reconocimiento de redes, cifrado de archivos y modificación de logs y registros"
      ],
      "stackNote": "VMware Workstation sostiene el entorno virtual. Bash y PowerShell son los lenguajes previstos para los escenarios. La vista de demostración usa una API local en Python.",
      "detail": "El laboratorio combina un entorno industrial virtualizado con herramientas de defensa. En cada ejercicio se compara la actividad simulada con los eventos que registra Kaspersky Industrial CyberSecurity.",
      "github": "",
      "url": "",
      "roles": [
        {
          "label": "Ataque",
          "tools": [
            "Bash",
            "PowerShell"
          ]
        },
        {
          "label": "Víctima",
          "tools": [
            "AVEVA"
          ]
        },
        {
          "label": "Defensa",
          "tools": [
            "Kaspersky ICS"
          ]
        }
      ]
    },
    {
      "id": "sage",
      "page": "sage.html",
      "title": "SAGE",
      "description": "SAGE es el Sistema de Asistencia y Gestión de Eventos. La plataforma permite organizar eventos, asistir a los participantes mediante EVA, una asistente de inteligencia artificial, y recopilar información sobre el desarrollo de cada encuentro.",
      "discipline": "Gestión y análisis de eventos",
      "context": "SAGE fue nuestro proyecto grupal final de la Tecnicatura Superior en Sistemas IT.",
      "technologies": [
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "NestJS",
        "Prisma",
        "PostgreSQL",
        "Auth0",
        "FastAPI",
        "Ollama",
        "Nomic Embeddings",
        "Pocket TTS",
        "PyTorch",
        "Docker",
        "Oracle"
      ],
      "knowledge": [
        "Análisis y especificación de requisitos",
        "Diseño de sistemas y definición de sus componentes",
        "Modelado de datos y relaciones entre entidades",
        "Desarrollo de servicios backend con NestJS",
        "Integración de Auth0 para la autenticación de usuarios",
        "Integración de servicios externos mediante las APIs de Google"
      ],
      "stackNote": "Next.js sostiene el portal. NestJS y PostgreSQL gestionan los datos del evento. EVA combina Ollama y Pocket TTS, y FastAPI participa en la captura de datos.",
      "summaryTitle": "Producto",
      "contextDetail": "Me desempeñé como Project Manager, Team Leader y Backend Developer. Combiné la planificación del proyecto y la coordinación del equipo con el desarrollo de servicios backend.",
      "leadership": [
        "Gestión y planificación de proyectos",
        "Liderazgo y coordinación de equipos",
        "Organización de tareas y seguimiento del desarrollo"
      ]
    }
  ]
};
