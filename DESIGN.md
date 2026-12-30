---
name: "Leandro Laiker Portfolio"
description: "A quiet orbital threshold into Leandro Laiker’s portfolio."
colors:
  space: "#02050b"
  deep-blue: "#071426"
  atmosphere: "#1a4d7a"
  light-blue: "#8bcfff"
  warm-white: "#f3f3f0"
  muted-blue: "#aab8c8"
typography:
  display:
    fontFamily: "Instrument Serif, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.2rem, 6.95vw, 7.25rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.013em"
  title:
    fontFamily: "Instrument Serif, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3rem, 6vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Instrument Serif, Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.7rem)"
    fontWeight: 400
  label:
    fontFamily: "IBM Plex Mono, Courier New, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.31em"
rounded:
  tight: "2px"
spacing:
  page-gutter: "clamp(24px, 2.4vw, 40px)"
components:
  explore-link:
    backgroundColor: "linear-gradient(180deg, rgba(7, 19, 35, 0.82), rgba(2, 8, 18, 0.92))"
    textColor: "#f0f3f5"
    typography: "{typography.label}"
    rounded: "{rounded.tight}"
    padding: "0 25px 0 31px"
    height: "56px"
    width: "230px"
  explore-link-active:
    backgroundColor: "#04101d"
  profile-link-disabled:
    backgroundColor: "transparent"
    textColor: "#e9edf1"
    size: "22px × 24px"
---

# Design System: Leandro Laiker Portfolio

## Overview

**Creative North Star: "The Orbital Threshold"**

The welcome screen is a restrained, cinematic entrance: the supplied Earth-at-dawn photograph carries the scene while a centered editorial voice gives it a human focal point. Deep orbital black, a faint blue horizon, and sparse interface details preserve the image’s scale instead of competing with it. The shared journey and project scenes follow assets/CATALOG.md and ADR-001.md.

Instrument Serif brings a warm, literary voice to the name and Spanish motto. IBM Plex Mono is reserved for the action and technical labels, so the interface reads as editorial first and quietly precise second. The monochrome upper-right profile controls and five-node indicator are the recurring graphic language. The personal signature links to the welcome scene.

**Key Characteristics:**
- Full-viewport orbital image, darkened only with restrained directional shading.
- Warm serif copy against a near-black and deep-blue field.
- Technical mono labels and thin, atmospheric blue linework.
- Sparse controls; four professional/contact destinations remain disabled until configured.

## Colors

The palette moves from near-black space through a subdued blue atmosphere to cool light accents and warm-white type.

### Primary
- **Horizon Light:** the restrained blue accent for focus, active states, hover feedback, and atmospheric linework.
- **Orbit Blue:** the deeper blue used in the scene’s atmospheric accents.

### Neutral
- **Space:** the page ground and the darkest edge of the image treatment.
- **Deep Blue:** the action’s dark surface and other recessed interface details.
- **Warm White:** the primary name and other high-priority lettering.
- **Muted Blue:** secondary technical and indicator details.

### Named Rules
**The Image-First Rule.** Let the Earth-at-dawn photograph provide most of the scene’s visual richness; interface accents stay sparse and low contrast.

## Typography

**Display Font:** Instrument Serif with Cormorant Garamond and Georgia fallbacks.  
**Body Font:** Instrument Serif with Cormorant Garamond and Georgia fallbacks.  
**Label/Mono Font:** IBM Plex Mono with Courier New fallback.

**Character:** An editorial serif carries the personal message; a restrained mono voice distinguishes actions and technical details.

### Hierarchy
- **Display** (regular, responsive clamp, tight leading): the centered portfolio name.
- **Title** (regular, responsive clamp, compact leading): the existing projects-section heading.
- **Body** (regular, responsive clamp): the existing projects introduction, styled in italic; serif styling is inherited from the page.
- **Motto** (regular italic serif, responsive size): the single Spanish line beneath the name.
- **Label** (regular mono, 13px, widely tracked, uppercase): the outlined “Explorar” action; smaller mono sizes appear in the existing empty state and return link.

### Named Rules
**The Two-Voice Rule.** Keep expressive name and editorial copy in Instrument Serif; reserve IBM Plex Mono for actions and compact technical labels.

## Layout

The welcome is a full-viewport scene (`100svh`) with an upper-right header containing only three LinkedIn, GitHub, and email controls, centered hero copy, lower five-node journey line, and a bottom-centered scroll cue. The supplied signature occupies the upper left. A centered content width constrains the hero and journey; the header follows a fluid page gutter that resolves to a fixed mobile inset.

At widths up to 700px, the hero narrows and moves slightly higher, the action and five-node indicator tighten, and the supplied 1672 × 941 image is positioned at the implementation’s fixed mobile crop rather than using the desktop centered cover treatment. A narrower 360px breakpoint reduces hero type and indicator margins; short mobile viewports move the hero upward again. Each project uses one viewport with four interactive targets.

## Elevation & Depth

Depth comes from the photograph, subtle black overlays, tonal gradients, and a few soft blue glows; there is no general card-shadow system. The horizon line and active journey node use restrained ambient glow, while the explore control adds a faint glow only on hover. The page honors reduced-motion preferences by suppressing entrance, transition, and smooth-scroll motion.

### Shadow Vocabulary
- **Horizon glow:** a diffuse blue halo around the thin horizon light.
- **Active-node halo:** a soft outer ring and glow distinguish the current node.
- **Action hover glow:** a restrained blue halo appears when the explore action is hovered.

### Motion
- **Orbital settling:** the Earth image settles once over 4 seconds from `scale(1.06) translate3d(-0.3%, 0.35%, 0)` to `scale(1.01) translate3d(0, 0, 0)` using a 0.16,1,0.3,1 cubic-bezier, then remains still. The settled transform is `scale(1.01)` with a 50% 48% origin.
- **Reduced motion:** when `prefers-reduced-motion: reduce` is active, the Earth animation is removed and the image keeps the settled `scale(1.01)` crop; smooth scrolling and fine UI transitions are also minimized.

### Named Rules
**The Atmospheric-Depth Rule.** Use glow to reinforce the horizon or an active interaction; do not turn it into a general elevation treatment.

## Shapes

Most geometry is crisp: the action has only a slight corner round, and indicator nodes are circular. Borders are thin and cool-toned. The supplied photo is clipped by the full-screen scene, with its mobile crop handled separately.

## Components

### Explore action
- **Character:** A quiet, outlined invitation with a small directional arrow.
- **Shape:** Nearly square corners with a slight round (2px).
- **Color and size:** Pale border and lettering on a translucent deep-blue gradient; 230px minimum width and 56px height on desktop, with a slightly narrower mobile minimum.
- **Typography:** Uppercase IBM Plex Mono with generous tracking.
- **Hover / Focus:** Hover lifts the control, shifts its border and surface toward blue, adds a faint glow, and nudges the arrow. Keyboard focus uses the shared light-blue outline with offset.
- **Pressed:** The control settles down 1px, shifts to a solid near-black blue surface, keeps its light-blue border, and moves the arrow 1px; the state transitions in 180ms.

### Upper-right social and contact controls
- **Character:** Three small monochrome LinkedIn, GitHub, and email glyphs sit at the upper right; the mail control opens Contacto and CV.
- **Shape:** Each glyph occupies a 22 × 24px transparent hit area with no enclosing badge.
- **State:** The profile controls are disabled while their real destinations are absent. They become links only when configured; their hover treatment applies to enabled controls.
- **Responsive position:** Header inset remains upper right at mobile widths; the three controls retain their compact 21 × 23px sizing and 13px gap below 700px.

### Journey indicator
- **Character:** Five evenly spaced circular nodes sit on a fine horizontal line; each node links to a scene, with the first active on arrival.
- **Shape:** Thin circular outlines, with a larger pale active node and soft blue halo.
- **Responsive behavior:** The indicator remains near the bottom of the welcome scene and reduces its horizontal padding on narrow screens.

### Interactive projects

MIPS uses the wearable display, LEV-ICS uses the red nodes and SAGE uses the doors. Only one panel can be open. The project palette applies to navigation without changing its geometry. See assets/CATALOG.md for exact colors, fonts and coordinates. The closing scene repeats the orbital photograph and places the four contact controls centrally. Keep pending destinations disabled.

### Independent project pages

Use the shared masthead and footer in each case study, with ordinary vertical scrolling. MIPS pairs Manrope with a mint instrument dial. LEV-ICS uses Chakra Petch and JetBrains Mono on an industrial grid. SAGE sets the narrative headings in Instrument Serif, with Lato for reading and controls. Keep the animated journey separate from the pages and label illustrative content where it appears.
