---
name: Canva Gym Box
description: Retícula suiza deportiva en blanco y cobalto.
colors:
  ink: "#0A1628"
  box: "#0D3B9E"
  action: "#1D63FF"
  ice: "#E6EEFF"
  steel: "#CBD5E1"
  concrete: "#F3F6FA"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "13.34cqw"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(42px,5.3cqw,84px)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(16px,1.55cqw,23px)"
    lineHeight: 1.36
rounded:
  segment: "3px"
  control: "5px"
  dialog: "6px"
spacing:
  field: "9px"
  summary: "16px"
  dialog: "24px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "9px 16px"
  button-primary-hover:
    backgroundColor: "{colors.box}"
  button-back:
    textColor: "{colors.ink}"
    padding: "9px 16px"
  cycles:
    rounded: "{rounded.control}"
  input:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "{spacing.field}"
  navigation:
    textColor: "{colors.ink}"
    backgroundColor: "{colors.white}"
  progress:
    backgroundColor: "{colors.ice}"
    height: "6px"
---

# Design System: Canva Gym Box

## Overview

**Creative North Star: "El box a la luz de la mañana"**

La fotografía abierta y el fondo blanco dejan ver el entrenamiento en grupo. La rotulación condensada da al titular la escala de un cartel deportivo.

La retícula alinea el precio, los ciclos y los horarios para facilitar la comparación desde el móvil.

**Key Characteristics:**

- Titulares en mayúsculas y cifras tabulares.
- Siluetas blancas sobre cobalto.

## Colors

El cobalto marca la última palabra del titular, las disciplinas y las cabeceras de tabla. El azul brillante indica la acción principal y la selección actual. La tinta oscura se usa en texto, el acero en divisores, el gris hormigón en fondos de sección y el azul hielo en avisos.

## Typography

Barlow Condensed se usa en títulos, precios, navegación y botones. Inter se usa en descripciones, tablas y formularios. El estilo body corresponde al párrafo de la oferta. El diálogo usa 15 px y baja a 14 px en móvil.

## Layout

El contenedor ocupa el 94 % hasta 1500 px. Foto y oferta se reparten el ancho en 52 % y 48 %. A 1050 px se compactan los espacios. A 900 px el menú se despliega y la oferta pasa encima de la foto. A 550 px el contenedor ocupa el 91 %, el titular se divide en dos líneas y las ventajas pasan debajo del precio.

## Elevation & Depth

Las líneas y los cambios de fondo separan los bloques sin sombras. El diálogo oscurece la página con `#0a16288c`.

## Shapes

La fotografía conserva esquinas rectas. Los controles tienen curvas discretas y la franja deportiva alterna seis siluetas con divisores verticales.

## Components

- **Navegación.** Una línea azul de 4 px identifica la sección actual.
- **Botones.** Altura mínima de 46 px. Al pasar el puntero suben 2 px y el botón principal cambia a cobalto. El estado deshabilitado usa fondo acero.
- **Ciclos.** Cuatro segmentos del mismo ancho comparten un borde de tinta. El atributo `aria-pressed` identifica el ciclo elegido.
- **Formulario.** Campos de al menos 44 px de alto. Los errores combinan contorno y texto de ayuda. El progreso avanza en una barra azul.

## Do's and Don'ts

### Do:

- **Do** conservar el foco visible de 3 px con separación de 3 px.
- **Do** respetar la preferencia de movimiento reducido al desactivar las transiciones.

### Don't:

- **Don't** añadir sombras decorativas a los bloques de la retícula.
