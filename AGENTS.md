# Website project guidance

## Site style and theme

- Keep the existing personal portfolio style: a dark outer page with the established landscape and cloud header, a white content area, and orange highlights.
- Match existing typography, spacing, navigation, and responsive behavior. Prefer extending current styles and Hugo components over introducing a separate visual system.
- Project cards should stay flat and gallery-like, with the whole card clickable when it has a link. Do not add drop shadows.

## Project profiles

- Each project is a Hugo page bundle under `content/project/<slug>/` with an `index.md` and `profile.svg`.
- Keep profile artwork at a 16:9 aspect ratio with a `640 360` viewBox. Use clean, flat vector shapes that make the project's purpose clear at card size.
- Use a neutral grayscale palette with the site orange as the only saturated accent: charcoal `#292929`, gray `#555555`, light gray `#999999`, orange `#ff6a25`, and off-white `#f2f2f2`. Do not use blue or teal hues.
- Give each project a distinct visual metaphor while keeping the palette, typography, and minimal level of detail consistent. Prefer a few clear flat shapes. Avoid gradients, filters, and decorative effects that compete with the subject.
- Do not put project names, initials, or other wordmarks in profile artwork; the card displays the project name separately.
- Avoid visible text in profile artwork unless it is needed to explain the visual metaphor. Include a `<title>` and `<desc>` when the icon benefits from a fuller accessible description.
- Keep project metadata in the page bundle front matter and preserve the `profile`, `video`, `link`, `tags`, and `archived` fields used by the project list.
