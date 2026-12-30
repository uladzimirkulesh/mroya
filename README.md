## Mroya WordPress Theme

Mroya is a lightweight Full Site Editing (FSE) WordPress theme designed for building fast, modern, and professional websites. Built with performance and simplicity in mind, it provides a clean foundation without unnecessary code or bloated features, making it easy to customize and extend.

The theme includes carefully crafted templates and patterns for essential pages such as the homepage, about, contact, blog, and archives, offering a solid starting point for business websites while remaining flexible enough for many other projects.

Mroya fully supports the WordPress Site Editor and follows modern development best practices, including responsive layouts, semantic markup and accessibility considerations.

Additional functionality, including advanced GSAP-powered animations, can be added through an optional premium companion plugin while keeping the core theme lightweight.

### Asset ownership and child themes

Parent-owned frontend and admin assets use the parent theme version. The editor script supports child theme overrides and uses the version of the theme providing the selected script file (including the `SCRIPT_DEBUG` variant).

### Keep Reading pattern

The All Stories link uses the WordPress posts archive URL. If no separate posts page is assigned, WordPress returns the home URL. Previously saved copies of the pattern are not updated automatically.

The `related-posts` Query Loop identifier applies the related-post filter only on single standard posts. The filter uses the current post categories when available and excludes the current post while preserving existing post exclusions.
