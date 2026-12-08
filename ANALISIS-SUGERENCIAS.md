# Análisis UX/UI y Frontend — Portafolio EfraDev

Documento de referencia para decidir **qué se hará** y **qué no se hará** en cada sección del sitio.

---

## 1. Head, meta y recursos

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 1.1 | Añadir `favicon.ico` o favicon en SVG | ☐ | ☐ | Mejora reconocimiento en pestañas y bookmarks. |
| 1.2 | Meta description única para SEO | ☐ | ☐ | Ej: "Portafolio de Efrain — Desarrollador Web FullStack". |
| 1.3 | Meta og:image para redes sociales | ☐ | ☐ | Imagen que se muestra al compartir el enlace. |
| 1.4 | Título consistente: "EfrainDev" vs "EfraDev" en nav | ☐ | ☐ | Unificar marca en `<title>` y en navbar. |
| 1.5 | Cargar React/Tailwind desde CDN (mantener como está) | ☐ | ☐ | Aceptable para portafolio simple; para producción valorar build. |
| 1.6 | Añadir `lang="es"` en html | ✅ | | Ya está. |

---

## 2. Navegación (Nav)

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 2.1 | Indicador visual de sección activa al hacer scroll | ☐ | ☐ | Resaltar "Proyectos", "Contacto", etc. según scroll. |
| 2.2 | Estilos de focus visible para teclado (accesibilidad) | ☐ | ☐ | `:focus-visible` en botones/links del menú. |
| 2.3 | Cerrar menú móvil al hacer click fuera | ☐ | ☐ | Mejor UX en menú hamburguesa. |
| 2.4 | Añadir `aria-expanded` y `aria-label` al botón menú móvil | ☐ | ☐ | Lectores de pantalla. |
| 2.5 | Logo/texto "EfraDev" como link a `#home` | ☐ | ☐ | Comportamiento esperado en portafolios. |
| 2.6 | Transición suave al mostrar/ocultar barra con blur | ☐ | ☐ | Opcional; ya hay transición básica. |

---

## 3. Hero

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 3.1 | Corregir texto cortado: "con HTML, CSS, PHP..." (falta punto o continuación) | ☐ | ☐ | Hay una coma final suelta; cerrar frase. |
| 3.2 | Unificar "Fullstack Jr." (Hero vs About) | ☐ | ☐ | Mismo nivel en todo el sitio. |
| 3.3 | Añadir CTA "Descargar CV" si tienes PDF | ☐ | ☐ | Muy valorado en portafolios. |
| 3.4 | Flecha de scroll con animación más sutil | ☐ | ☐ | Evitar que compita con el CTA principal. |
| 3.5 | Reducir tamaño de título en móvil si desborda | ☐ | ☐ | Revisar `text-5xl`/`text-7xl` en pantallas pequeñas. |
| 3.6 | Mantener un solo CTA principal (Ver Proyectos) | ☐ | ☐ | Tener dos CTAs está bien; no añadir más. |

---

## 4. Sobre Mí (About)

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 4.1 | Foto o avatar opcional | ☐ | ☐ | Aumenta confianza; no obligatorio. |
| 4.2 | Unificar "2 años" de experiencia en Hero/About/otros | ☐ | ☐ | Mismo dato en toda la página. |
| 4.3 | Enlaces internos a "Proyectos" o "Contacto" en el texto | ☐ | ☐ | Opcional para guiar al usuario. |
| 4.4 | Mantener bloques de valor (Innovación, Rendimiento, Responsive) | ☐ | ☐ | Estructura clara; no sobrecargar. |
| 4.5 | Animaciones al entrar en viewport (Intersection Observer) | ☐ | ☐ | Las animaciones actuales son al cargar; se puede mejorar. |

---

## 5. Habilidades (Skills)

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 5.1 | Barras de progreso animadas al entrar en viewport | ☐ | ☐ | Evitar animar todo al cargar la página. |
| 5.2 | Revisar porcentajes para que sean creíbles y coherentes | ☐ | ☐ | Evitar muchos 88–92%; algo de variedad. |
| 5.3 | Iconos SVG en lugar de emojis para mejor control visual | ☐ | ☐ | Opcional; emojis son válidos pero menos profesionales. |
| 5.4 | No añadir demasiadas habilidades | ☐ | ☐ | 10 está bien; más puede saturar. |
| 5.5 | Agrupar por categoría (Frontend, Backend, Herramientas) | ☐ | ☐ | Opcional; mejora escaneabilidad. |

---

## 6. Proyectos (Projects)

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 6.1 | Enlace a GitHub real donde exista (ahora varios son `#`) | ☐ | ☐ | Si no hay repo, quitar botón o poner "Próximamente". |
| 6.2 | Corregir "SaaS" → "SASS" en Techno & EDM Festival | ☐ | ☐ | Es preprocesador CSS, no Software as a Service. |
| 6.3 | Añadir `loading="lazy"` a imágenes de proyectos | ☐ | ☐ | Mejora rendimiento. |
| 6.4 | `<img>` con `alt` descriptivo (ya tienes `alt={project.title}`) | ✅ | | Mantener y asegurar que describa el proyecto. |
| 6.5 | Fallback si `.webp` falla (ej. `<picture>` con .png) | ☐ | ☐ | Mejor compatibilidad. |
| 6.6 | Botón "Código" / GitHub solo si el enlace es válido | ☐ | ☐ | Evitar links a `#`. |
| 6.7 | Efecto hover en cards (ya hay translateY y glow) | ✅ | | No sobrecargar más efectos. |
| 6.8 | Filtrar por tecnología (opcional) | ☐ | ☐ | Solo si quieres interactividad extra; no necesario. |

---

## 7. Contacto

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 7.1 | **Implementar el formulario**: hay estado pero no hay inputs en el JSX | ☐ | ☐ | Bug: `formData`, `handleChange`, `handleSubmit` existen pero no hay `<form>` ni campos. |
| 7.2 | Si el form es solo decorativo, quitar estado y usar solo mailto/links | ☐ | ☐ | Decisión: form real (backend/Formspree) o solo email/LinkedIn. |
| 7.3 | Enlaces de email clickeables (`mailto:`) | ☐ | ☐ | En la sección de datos de contacto. |
| 7.4 | Validación básica en front (email, campos requeridos) | ☐ | ☐ | Si se implementa formulario. |
| 7.5 | Mensaje de éxito/error en lugar de `alert()` | ☐ | ☐ | Mejor UX que un alert nativo. |
| 7.6 | Mantener GitHub y LinkedIn visibles | ✅ | ☐ | Ya están; comprobar que las URLs sean las correctas. |

---

## 8. Footer

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 8.1 | Enlace "Subir" al inicio (opcional) | ☐ | ☐ | Útil en páginas largas. |
| 8.2 | Año dinámico con JavaScript (ej. `new Date().getFullYear()`) | ☐ | ☐ | Evita tener que cambiar el año a mano. |
| 8.3 | Mantener mensaje "Hecho con ❤️ y ReactJS" | ☐ | ☐ | Decisión de marca. |
| 8.4 | No duplicar enlaces de redes en footer si ya están en Contacto | ☐ | ☐ | Opcional; a veces se ponen en ambos. |

---

## 9. Accesibilidad y rendimiento

| # | Sugerencia | Se hará | No se hará | Notas |
|---|------------|---------|------------|--------|
| 9.1 | Contraste de texto (gris sobre fondo oscuro) | ☐ | ☐ | Revisar que cumpla WCAG 2.1 AA. |
| 9.2 | Focus visible en todos los elementos interactivos | ☐ | ☐ | Nav, botones, links, cards clickeables. |
| 9.3 | Scrollbar personalizada solo WebKit | ☐ | ☐ | Añadir `scrollbar-color` para Firefox si se desea. |
| 9.4 | Reducir movimiento para `prefers-reduced-motion` | ☐ | ☐ | Respetar preferencia del usuario. |
| 9.5 | Evitar animación de fondo muy pesada en móvil | ☐ | ☐ | Considerar desactivar `animated-bg` en viewports pequeños. |

---

## 10. Resumen de prioridades

### Crítico (bugs / incoherencias)
- **Contacto**: Formulario con estado pero sin inputs en el DOM — o implementar form o eliminar estado y usar solo mailto/links.
- **Proyectos**: Enlaces GitHub a `#` — quitar o sustituir por URLs reales.
- **Texto**: "SaaS" → "SASS" en proyecto Techno; coma suelta en Hero.

### Recomendado (UX/UI y claridad)
- Indicador de sección activa en la nav.
- Focus visible para teclado.
- Unificar marca (EfraDev / EfrainDev) y años de experiencia.
- Favicon + meta description (y opcional og:image).

### Opcional (mejoras)
- Barras de habilidades animadas al entrar en viewport.
- Foto en About, botón "Descargar CV" en Hero.
- Lazy loading en imágenes de proyectos.
- Año dinámico en footer.

---

Puedes ir marcando **Se hará** / **No se hará** en cada fila según lo que quieras implementar. Si indicas qué filas quieres aplicar, se puede bajar a cambios concretos en el código (por ejemplo: arreglar el formulario de contacto, enlaces GitHub y texto del Hero).
