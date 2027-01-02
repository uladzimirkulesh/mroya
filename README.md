## Mroya WordPress Theme

Mroya is a lightweight Full Site Editing (FSE) WordPress theme designed for building fast, modern, and professional websites. Built with performance and simplicity in mind, it provides a clean foundation without unnecessary code or bloated features, making it easy to customize and extend.

The theme includes carefully crafted templates and patterns for essential pages such as the homepage, about, contact, blog, and archives, offering a solid starting point for business websites while remaining flexible enough for many other projects.

Mroya fully supports the WordPress Site Editor and follows modern development best practices, including responsive layouts, semantic markup and accessibility considerations.

Additional functionality, including advanced GSAP-powered animations, can be added through an optional premium companion plugin while keeping the core theme lightweight.

### AI agent support

The theme includes `AGENTS.md` in its installable package to help AI coding assistants understand Mroya's architecture, extension points, and safety conventions. It covers both upstream development and site customization. Site owners should prefer the Site Editor or a child theme rather than modifying the installed parent theme directly. See [CONTRIBUTING.md](CONTRIBUTING.md) for the complete Git repository's development workflow.

### Asset ownership and child themes

Parent-owned frontend and admin assets use the parent theme version. The editor script supports child theme overrides and uses the version of the theme providing the selected script file (including the `SCRIPT_DEBUG` variant).

### Keep Reading pattern

The All Stories link uses the WordPress posts archive URL. If no separate posts page is assigned, WordPress returns the home URL. Previously saved copies of the pattern are not updated automatically.

The `related-posts` Query Loop identifier applies the related-post filter only on single standard posts. The filter uses the current post categories when available and excludes the current post while preserving existing post exclusions.

### Form styling

Global form element styles are defined in `theme.json`. The Search block references the global text input border, padding, and focus border color through `ref` values. Search-specific layout and button positioning remain in `src/scss/blocks/_search.scss`. Form child spacing and textarea resizing are scoped to comment forms; other forms control their own layout.

### Default home and fallback templates

Both `templates/home.html` and `templates/index.html` intentionally use the `mroya/template-home-default` landing page pattern. A child theme can override these templates and reference the existing `mroya/template-home-blog` pattern to display a posts index instead. Saved Site Editor templates take precedence over theme files.

### Section 1 color palette

The `section-1` block style variation in `styles/sections/section-1.json` locally overrides the semantic color presets for the dark section and its descendants. Global palette changes alone do not replace these explicit section colors. A child theme can override the variation with its own `styles/sections/section-1.json` file, preserving the `section-1` slug and supported block types.

Page and single post title patterns explicitly use the `contrast` preset so their color follows the section palette. Previously saved template customizations are not automatically updated.

### Image border radius

WordPress applies image border settings to the image itself. The frontend helper copies the computed radius to the wrappers of `core/image` and `core/post-featured-image` blocks so that clipping and custom styling remain consistent. This is especially important for the featured image scaling effect in the Query Loop. The helper reads all image styles before writing wrapper styles, without waiting for image loading. It runs once during frontend initialization and does not observe later style changes.

### Sidebar

The sidebar uses progressive enhancement. When JavaScript is unavailable or the required markup is missing, the widgets remain in the normal page flow. With JavaScript, the theme enhances the existing `.sidebar` and `.sidebar__widgets` elements as a modal panel, preserving the `.sidebar-close` controls and the existing `widgets` anchor when unique.

The `mroya-sidebar-bootstrap` inline script adds a temporary root class before the page is painted and removes it when the DOM is ready. This prevents the uninitialized panel from flashing during normal loading without permanently hiding the fallback when the frontend script fails to load. Sidebar transitions are enabled only after the first opening and respect the reduced-motion preference.

The panel traps keyboard focus while open, closes with Escape, restores the opener's focus and preserves existing background `inert` states. Its scrollable widget container receives `data-lenis-prevent` during initialization so that native scrolling works with Lenis, without requiring the animation plugin.

### Mroya Animations integration

The optional animation assets are loaded only when the parent theme is active and the plugin's front-end script handle is registered. Child themes own their custom animation integrations.

Mroya 2.4.0 supports Mroya Animations 4.0.0. When upgrading from Mroya 2.3.0, update both products together if you use theme-specific animations.

The theme reads `gsap` and `ScrollTrigger` from `window.MroyaAnimations`, not browser globals. The script depends on `mroya-screen` and `mroya-animations-screen`; the stylesheet depends on `mroya-style` and the plugin stylesheet of the same handle as its script. Register the motion query even when starting in reduced motion, then check `isActive()` before creating animations. Older plugin builds without this interface skip theme effects. The theme does not require the plugin. The theme owns and reverts its custom animation context separately from the plugin's helpers and Lenis. It initializes when motion is allowed and the plugin is available, restores the original DOM and styles on reduced-motion changes or loss of plugin availability, and can initialize again when motion is allowed. A failed initialization reverts the theme effects without changing plugin state.

Reveal targets receive theme-owned initial states only when their animations are initialized; uninitialized or dynamically inserted content remains visible. Keyboard focus inside a reveal target overrides its hidden initial state. The theme does not rely on global GSAP or ScrollTrigger defaults.

The Services section animates horizontal separators with `scaleX` from the left edge instead of changing their width. WordPress and site styles retain control of the separator layout and width.
