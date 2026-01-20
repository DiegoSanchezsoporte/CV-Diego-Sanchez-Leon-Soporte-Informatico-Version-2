/**
 * CV Data Object
 * Edit your personal information, experience, and projects here.
 */
const cvData = {
    personal: {
        name: "Diego Sánchez León",
        title: "Soporte Informático (N1/N2) | Analista Programador",
        summary: "Profesional con sólida experiencia en resolución de incidentes, soporte en terreno y remoto. Especialista en instalación de software, configuración de hardware, redes y continuidad operativa. Enfocado en la optimización de procesos TI, documentación técnica y excelencia en el servicio al usuario final con conocimientos en ciberseguridad aplicada.",
        email: "diego.analistaprogramadorti@gmail.com",
        phone: "+56921733645",
        location: "Chile",
        github: "https://github.com/tu-usuario", // Reemplazar con real
        linkedin: "https://linkedin.com/in/tu-usuario", // Reemplazar con real
        whatsapp: "https://wa.me/56921733645",
        aboutMe: "Analista Programador y técnico de Soporte Informático con enfoque en eficiencia operativa. Mi objetivo es garantizar que la infraestructura tecnológica de la empresa funcione sin interrupciones, proporcionando soluciones rápidas y definitivas a los desafíos técnicos cotidianos. Combino habilidades técnicas de hardware y redes con la capacidad analítica de la programación para automatizar tareas y mejorar el flujo de trabajo."
    },
    achievements: [
        {
            title: "Reducción de Interrupciones",
            metric: "30%",
            description: "Reduje interrupciones en salas y laboratorios mediante mantención preventiva/correctiva, checklist y soporte en vivo."
        },
        {
            title: "Optimización de Setup",
            metric: "40%",
            description: "Disminuí tiempos de setup estandarizando imágenes base, guías/scripts y validación previa."
        },
        {
            title: "Renovación Tecnológica",
            metric: "75%",
            description: "Aceleré el ciclo de renovación de equipos mediante priorización por criticidad y coordinación efectiva."
        },
        {
            title: "Excelencia en Eventos",
            metric: "95%",
            description: "Logré reuniones Zoom sin incidentes críticos con preparación de audio/video y soporte previo."
        },
        {
            title: "Mejora de MTTR",
            metric: "25%",
            description: "Reduje el MTTR gracias a priorización por criticidad, diagnóstico estructurado y documentación reutilizable."
        },
        {
            title: "Prevención de Fallas",
            metric: "28%",
            description: "Disminuí recurrencia de fallas aplicando análisis causa raíz y estandarización de configuraciones."
        },
        {
            title: "Soporte de Impresión",
            metric: "35%",
            description: "Reduje incidentes de impresión mediante mantenimiento preventivo y drivers estandarizados."
        },
        {
            title: "Gestión de Accesos",
            metric: "32%",
            description: "Mejoré continuidad de acceso administrando Active Directory y estandarizando altas/bajas/cambios."
        },
        {
            title: "Base de Conocimiento",
            metric: "29%",
            description: "Reduje recurrencia de incidentes con base de conocimiento y cierre documentado."
        }
    ],
    skills: {
        categories: [
            {
                name: "Soporte y Sistemas",
                items: [
                    { name: "Windows 10/11", level: "Avanzado" },
                    { name: "Soporte Usuario Final", level: "Avanzado" },
                    { name: "Hardware Troubleshooting", level: "Avanzado" },
                    { name: "Linux Básico (Ubuntu)", level: "Intermedio" },
                    { name: "Microsoft 365 / Outlook", level: "Avanzado" }
                ]
            },
            {
                name: "Instalación y Configuración",
                items: [
                    { name: "Estandarización de Setup", level: "Avanzado" },
                    { name: "Imágenes Base & Checklist", level: "Avanzado" },
                    { name: "Validación Post-Instalación", level: "Avanzado" }
                ]
            },
            {
                name: "Impresoras",
                items: [
                    { name: "Red/USB & Spooler", level: "Avanzado" },
                    { name: "Drivers & Connectivity", level: "Avanzado" },
                    { name: "Mantenimiento Preventivo", level: "Avanzado" }
                ]
            },
            {
                name: "Redes",
                items: [
                    { name: "TCP/IP, DNS, DHCP", level: "Intermedio" },
                    { name: "Wi-Fi Troubleshooting", level: "Avanzado" },
                    { name: "VPN & Herramientas Red", level: "Intermedio" }
                ]
            },
            {
                name: "Ciberseguridad Aplicada",
                items: [
                    { name: "Hardening & Updates", level: "Intermedio" },
                    { name: "Concientización Phishing", level: "Avanzado" },
                    { name: "Respaldo y Recuperación", level: "Avanzado" }
                ]
            }
        ],
        tools: [
            "AnyDesk", "TeamViewer", "RDP", "GLPI", "Jira", "Zendesk", "Power BI", "SAP", "Active Directory", "Outlook"
        ]
    },
    experience: [
        {
            company: "Carabineros de Chile",
            role: "Encargado TIC",
            period: "Noviembre 2024 – Diciembre 2025",
            location: "Chile",
            bullets: [
                "Asegurar continuidad de salas y laboratorios de capacitación, reduciendo interrupciones de clases en 30% mediante mantención preventiva/correctiva, checklist de preparación y soporte en vivo para oficiales y suboficiales.",
                "Instalar y configurar software y sistemas; estandarizar la preparación de equipos y salas, disminuyendo tiempos de setup en 40% mediante imágenes base, scripts/guías y validación previa de conectividad; administrar inventario TI (serie, estado y asignación) con respaldos de información.",
                "Gestionar solicitudes por correo/DOE para cambio y compra de equipos, acelerando el ciclo de renovación en 75% mediante priorización por criticidad, justificación técnica y coordinación con usuarios y recursos (datashow, audio y salas).",
                "Coordinar reuniones por Zoom a nivel nacional, logrando 95% de sesiones sin incidentes críticos mediante preparación de salas (audio/video); apoyar presentaciones y proyectos de ciberseguridad en aula."
            ]
        },
        {
            company: "Lumina Caserones / Lundin Mining",
            role: "Soporte Técnico en Terreno",
            period: "Febrero 2023",
            location: "Chile",
            bullets: [
                "Atender requerimientos mediante sistema de tickets, reduciendo el MTTR en 25% gracias a priorización por criticidad, diagnóstico estructurado y documentación de soluciones reutilizables.",
                "Diagnosticar y resolver incidencias de hardware y software en equipos de usuario final, disminuyendo recurrencia en 28% mediante análisis de causa raíz, coordinación de escalamiento con el equipo TI y estandarización de configuraciones.",
                "Configurar y mantener impresoras en red, reduciendo incidentes de impresión en 35% mediante mantenimiento preventivo, drivers estandarizados y verificación de conectividad.",
                "Brindar soporte a Microsoft/Outlook, Power BI y SAP; mejorar la disponibilidad de herramientas críticas en 20% mediante configuración guiada, validación post-instalación, inventario (incl. números de serie) y apoyo a controles de acceso (tarjetas de entrada)."
            ]
        },
        {
            company: "BMW Automotriz",
            role: "Soporte Técnico",
            period: "Enero 2022",
            location: "Chile",
            bullets: [
                "Configurar perfiles de usuario, accesos a recursos y cuentas de correo; mejorar la continuidad de acceso en 32% mediante administración de Active Directory (usuarios y PCs) y estandarización de altas/bajas/cambios.",
                "Documentar procedimientos y soluciones, reduciendo la recurrencia de incidentes en 29% y mejorando tiempos de atención mediante base de conocimiento y cierre con pasos reproducibles."
            ]
        }
    ],
    projects: [
        {
            title: "Checklist de preparación de salas",
            description: "Plantilla estructurada para validación de laboratorios antes de capacitaciones.",
            tech: "Documentation / QA",
            repo: "#",
            demo: "#"
        },
        {
            title: "Script de instalación y validación",
            description: "Automatización básica de despliegue de software y verificación post-instalación.",
            tech: "PowerShell / Batch",
            repo: "#",
            demo: "#"
        },
        {
            title: "Guía de troubleshooting impresoras",
            description: "Base de conocimiento para resolución rápida de problemas de spooler y drivers.",
            tech: "Documentation",
            repo: "#",
            demo: "#"
        },
        {
            title: "Dashboard de inventario TI",
            description: "Visualización estática de activos TI, números de serie y estados de asignación.",
            tech: "Power BI / Excel",
            repo: "#",
            demo: "#"
        },
        {
            title: "Script de respaldo y restauración",
            description: "Herramienta operativa para migración de perfiles de usuario.",
            tech: "Scripting",
            repo: "#",
            demo: "#"
        },
        {
            title: "Monitor de conectividad (Ping/DNS)",
            description: "Utilidad simple para diagnóstico rápido de conectividad de red local.",
            tech: "JavaScript / Script",
            repo: "#",
            demo: "#"
        }
    ]
};

// Exporting to window for easy access in main.js
window.cvData = cvData;
