<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Fresh opens, reloads, cached reopens, and pathname changes reset scroll after hydration; router restoration/hash replay stay disabled while native clicked anchors remain untouched — prevents stale Contact URLs from bypassing the Hero.
- Portfolio copy lives in `src/content/portfolio.ts` (English) and `portfolio.fr.ts` (French overrides); components read it via `useContent()` from `src/lib/i18n.tsx` and only render it — keeps text edits in one place and the EN/FR switch instant.
- Serve the current resume at `/Rimsha_Khan_CV.pdf` from `public/`; opening and downloading share the contact content URL — preserves direct same-origin PDF access and native downloads.
- The hero uses scoped palette tokens and a code-rendered five-stage CSS loop with one `--hero-cycle` clock; greeting slots, particle-to-marquee tracks, lockup, and flower/emblem all share it — keeps pause and seamless replay synchronized without video files.
- Cursor modes are opt-in via `data-cursor="default|text|card"` (+ `data-cursor-color`, `data-cursor-label`) on elements; explicit default overrides a parent's hover mode — add attributes rather than editing the cursor.
- Touch feedback uses a separate passive touch-listener layer with motion values; never prevent default gestures or enable Contact's magnetic drag on coarse pointers, so native page scrolling stays intact.
- Responsive type uses container-relative bounded sizes and sticky stages use dynamic viewport height; stable small-viewport scroll tracks retain deterministic deck segments during browser toolbar changes.
- Scroll reveals use framer-motion variants from `src/components/portfolio/motion.ts`, one transition style per section; put `whileInView` on an unclipped wrapper when the animated element uses clip-path — a fully clipped element never reports as in view.
- Profile and Work section shells stay stationary in normal flow with separate stacking layers; animate only interior content with no perspective or polygon shutter at their shared boundary to avoid observer jitter.
- Profile portrait uses 25 static full-image crops with viewport-unit scatter; a stationary 25%-visibility observer resets on exit and replays on entry, swapping to the original on completion — preserves framing and seam-free bidirectional replay.
- Selected Work maps native vertical progress through a spring to a centered, fanned `stackedProjects` track; arrows and horizontal gestures seek the same page-scroll coordinate without intercepting vertical input — prevents conflicting deck positions and releases naturally into the next section.
- Project details views use the controlled Radix dialog and AnimatePresence spring sheet in `EditorialView.tsx` — scroll locking, keyboard dismissal and focus trapping; Beyond the Brief stays inline as two side-by-side floating 3D flip cards over a sticky watermark title (no dialog).
- Campaign previews use hosted native videos with ref-driven muted playback from zero on active visible entry and pause on inactivity, hidden tabs, open details or unmount; pointer-transparent videos beneath the card click layer preserve the cursor and details flow, while dialogs retain native controlled videos — prevents off-screen playback and third-party player clutter.
- Contact uses stationary 15%-visibility observers around its transforming stage and local cascades, with opposing headline transforms mapped to reachable footer scroll endpoints; reduced motion renders all content without entrance transforms — prevents observer jitter and incomplete reveals at the page bottom.
- Page section colours come from the scroll-driven `PageTone` wrapper (`page-tone.ts` SECTION_TONES) setting semantic tokens on <main>; sections stay token-based with no theme classes — one continuous morph instead of hard section cuts.
- Competency roadmap uses responsive SVG curves with cumulative path lengths driving both reversible fill and milestone activation; scoped palette tokens keep its accent independent of other sections.
- Beyond the Brief ↔ This Is My Thing: `SmashTransition.tsx` scrubs ball (left) and racket (right) props from section scroll progress through a spring, converging into a smash at the exit; scrolling up rewinds it, never locks scroll — feels editorial instead of an auto-played cutscene.
