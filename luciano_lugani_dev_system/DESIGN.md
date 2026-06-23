---
name: Luciano Lugani Dev System
colors:
  surface: '#051424'
  surface-dim: '#051424'
  surface-bright: '#2c3a4c'
  surface-container-lowest: '#010f1f'
  surface-container-low: '#0d1c2d'
  surface-container: '#122131'
  surface-container-high: '#1c2b3c'
  surface-container-highest: '#273647'
  on-surface: '#d4e4fa'
  on-surface-variant: '#c6c6cd'
  inverse-surface: '#d4e4fa'
  inverse-on-surface: '#233143'
  outline: '#909097'
  outline-variant: '#45464d'
  surface-tint: '#bec6e0'
  primary: '#bec6e0'
  on-primary: '#283044'
  primary-container: '#0f172a'
  on-primary-container: '#798098'
  inverse-primary: '#565e74'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#bcc7de'
  on-tertiary: '#263143'
  tertiary-container: '#0c1829'
  on-tertiary-container: '#768197'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#051424'
  on-background: '#d4e4fa'
  surface-variant: '#273647'
typography:
  headline-xl:
    fontFamily: Montserrat
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  code-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  section-padding-desktop: 120px
  section-padding-mobile: 64px
---

## Brand & Style

El sistema de diseño para el portafolio de Luciano Lugani se define por una estética **Modern Corporate con influencias de Glassmorphism**. El objetivo es proyectar una imagen de alta competencia técnica, innovación y orden quirúrgico. 

La personalidad de la marca es la de un "Arquitecto Digital": alguien que no solo escribe código, sino que construye estructuras sólidas y estéticas. La interfaz debe sentirse profunda y dimensional, utilizando la transparencia y el desenfoque para jerarquizar la información sin saturar visualmente al usuario. El lenguaje visual es sobrio pero dinámico, diseñado para una audiencia de reclutadores tech, CTOs y clientes que buscan soluciones de software premium.

## Colors

La paleta se centra en una base de **Azul Pizarra Profundo** para establecer un entorno de trabajo serio y enfocado (modo oscuro por defecto).

- **Primario (#0F172A):** Fondo principal que reduce la fatiga visual y evoca la interfaz de un IDE moderno.
- **Secundario/Acento (#06B6D4):** Un Cian vibrante utilizado exclusivamente para llamadas a la acción, estados activos y puntos de enfoque crítico. Representa la energía y la innovación.
- **Terciario (#1E293B):** Utilizado para contenedores, tarjetas y capas superficiales que requieren separación del fondo.
- **Neutros:** Una escala de grises azulados para tipografía secundaria y bordes sutiles, manteniendo la armonía cromática.

## Typography

El sistema tipográfico utiliza una jerarquía clara para guiar al usuario a través del stack tecnológico y los proyectos.

- **Headlines (Montserrat):** Aporta un carácter geométrico y audaz. Se debe usar un tracking ligeramente negativo en tamaños grandes para una apariencia más compacta y moderna.
- **Body (Inter):** La fuente de trabajo por excelencia para interfaces. Su legibilidad en pantallas oscuras es superior, manteniendo la claridad en descripciones técnicas largas.
- **Labels & Code (Geist):** Introducimos Geist para elementos de interfaz pequeños y fragmentos de código, reforzando la identidad de "desarrollador" con su estética técnica y precisa.

## Layout & Spacing

El diseño sigue un **sistema de rejilla fluida de 12 columnas** para escritorio, reduciéndose a 4 columnas en dispositivos móviles.

- **Ritmo Vertical:** Basado en una unidad de 4px (8px, 16px, 24px, 32px, etc.).
- **Márgenes:** Se aplican márgenes amplios en las secciones para permitir que los elementos "respiren", reforzando la sensación de minimalismo y orden.
- **Contenedores:** El contenido principal se aloja en un contenedor máximo de 1280px para garantizar la legibilidad en monitores ultra-wide.
- **Adaptabilidad:** En móviles, el espaciado entre secciones se reduce, pero se mantiene el radio de curvatura de las tarjetas para conservar la identidad visual.

## Elevation & Depth

La profundidad se comunica mediante el uso de **Glassmorphism y capas tonales**.

1. **Nivel Base:** El fondo sólido (#0F172A).
2. **Nivel de Superficie (Tarjetas):** Fondos semi-transparentes con un desenfoque de fondo (backdrop-filter: blur(12px)) y un borde sutil de 1px con baja opacidad (blanco al 10%) para definir los límites.
3. **Sombras:** Se utilizan sombras ambientales muy difusas con un tinte azul oscuro para evitar que la interfaz se vea "sucia". No se usan sombras negras puras.
4. **Interacción:** Al hacer hover, los elementos deben elevarse visualmente aumentando la opacidad del fondo de la tarjeta y la intensidad del color del borde de acento.

## Shapes

La identidad visual se apoya en formas **suaves y orgánicas**. Se utiliza el nivel de redondez `2` para la mayoría de los contenedores, lo que se traduce en esquinas de 0.5rem por defecto, escalando a **1.5rem (rounded-xl)** para las tarjetas de proyectos principales y secciones destacadas. 

Esta redondez pronunciada contrasta con la rigidez del código y la tecnología, humanizando la marca personal de Luciano. Los botones de acción principal (CTA) pueden utilizar un radio de curvatura total (pill-shaped) para maximizar su clickability.

## Components

- **Tarjetas de Proyecto:** Deben implementar el efecto de cristal (glassmorphism). La imagen del proyecto debe tener un hover de escala suave (1.05x).
- **Botones:** 
    - *Primario:* Fondo Cian (#06B6D4), texto oscuro (#0F172A), sin borde, esquinas redondeadas xl.
    - *Secundario:* Fondo transparente, borde Cian, texto Cian.
- **Progress Bars (Skills):** Fondo oscuro (#1E293B) con el progreso en Cian. Deben incluir un resplandor (glow effect) sutil en el extremo de la barra de progreso para simular luz.
- **Chips / Tags:** Pequeñas cápsulas con fondo #1E293B y texto en gris claro (#94A3B8) para listar tecnologías (React, Node, etc.).
- **Inputs:** Bordes sutiles que se iluminan en Cian al recibir el foco, con un fondo ligeramente más oscuro que el nivel base para crear hendidura visual.
- **Navegación:** Un menú "sticky" con desenfoque de fondo que se funde con el contenido al hacer scroll.