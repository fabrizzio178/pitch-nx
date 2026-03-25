---
trigger: manual
---

Actúa como un Frontend Developer Senior con gran sentido del diseño UI/UX.
Necesito crear una Web App Mobile-First (SPA) en React que servirá como soporte visual para una entrevista de trabajo en la fintech Naranja X.
El diseño debe ser un "homenaje" respetuoso y "chill" a una billetera virtual, pero adaptada para presentar mi perfil profesional. NO debe parecer una plantilla de IA corporativa, sino un proyecto personal fresco, limpio y con mucha personalidad.

Stack Tecnológico y Reglas Estrictas

React (Functional Components) + TypeScript + Tailwind CSS.

PROHIBIDO usar Lucide React, Heroicons o librerías de íconos genéricas. La iconografía se resolverá 100% utilizando Emojis nativos integrados con buen gusto tipográfico.

NO incluir comentarios en el código generado.

El diseño debe estar centrado en la pantalla si se ve en desktop (max-width: 400px, aspect-ratio de celular, bordes redondeados rounded-[40px], sombra elegante shadow-2xl).

Toda la navegación se resolverá mediante Modales (pop-ups elegantes sobre la misma pantalla con fondo desenfocado o sombreado y un botón "X" para cerrar).

Paleta de Colores (Estilo Billetera NX)

Primario: Morado oscuro (ej: bg-[#4A148C] o similar).

Secundario/Acento: Naranja vibrante (ej: bg-[#FF5A00]).

Fondos: Gris muy sutil (bg-gray-50) con tarjetas blancas (bg-white).

Estructura de la Interfaz (Pantalla Principal)

1. Header

Saludo: "Hola, Fabrizzio 👋" (Texto gris oscuro, Fabrizzio en bold).

Esquina superior derecha: Un emoji de campanita 🔔 simulando notificaciones.

2. Main Card (Tarjeta de "Saldo")

Contenedor blanco con bordes bien redondeados y una sombra suave.

Título superior en gris: "Mi motor actual"

Valor principal (Texto gigante, bold, centrado): "100% Energía 🔋"

Debajo del valor principal, un botón pequeño naranja simulando una acción principal que diga "Ejecutar ideas 🚀".

3. Sección "Mis Atajos" (Grid de botones que abren Modales)

Grid de 4 columnas. Cada ítem es un círculo gris clarito con un emoji grande al centro, y texto pequeño debajo.

Al hacer clic en cualquiera, se debe abrir un Modal limpio con contenido de relleno sobre ese tema.

Ítem 1: Carrera 🎓

Ítem 2: Proyectos 💻

Ítem 3: Inspiración 🏎️

Ítem 4: Por qué Flux 🧡

4. Sección "Últimos Movimientos" (Actividad reciente)

Título: "Últimos hitos".

Lista vertical estilo transacciones bancarias. Cada fila debe tener:

Izquierda: Emoji circular.

Centro: Título y subtítulo.

Derecha: Estado en color verde simulando un ingreso.

Movimiento 1: 🎓 "Título Analista" / "UTN" / "Aprobado"

Movimiento 2: 🏠 "Deploy Domus" / "Proyecto Tesis" / "Backend exitoso"

Movimiento 3: ⚽ "Lanzamiento Picadito" / "App Full-Stack" / "MVP 1.0"

Comportamiento de Modales
Genera un estado genérico para los modales. Cuando se hace clic en un atajo (ej: "Proyectos"), un modal debe deslizarse o aparecer suavemente en el centro de la pantalla mostrando un título, un párrafo breve simulado y un botón de "Cerrar". Debe sentirse liviano, no como navegación pesada. Y no uses muchisimas animaciones porque luego el sistema empieza a funcionar lento. 
Esto no busca “imitar” una billetera existente.

Busca demostrar:
Comprensión de patrones UX reales
Capacidad de reinterpretación
Criterio visual
Atención al detalle
La app es un “guiño” respetuoso a productos que inspiran, no una copia.
Organiza todo segun el patrón que quieras, pero debemos ser capaces de encontrar cualquier código facilmente 
