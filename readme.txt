=== Mroya ===

Contributors: uladzimirkulesh
Tags: one-column, two-columns, three-columns, four-columns, grid-layout, wide-blocks, custom-colors, custom-header, custom-logo, custom-menu, featured-images, sticky-post, threaded-comments, full-site-editing, template-editing, block-patterns, block-styles, style-variations, editor-style, translation-ready, blog
Requires at least: 7.2
Tested up to: 7.2
Requires PHP: 7.4
Version: 2.4.0
License: GNU General Public License v2 or later
License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html

== Description ==

Mroya is a lightweight Full Site Editing (FSE) WordPress theme designed for building fast, modern, and professional websites. Built with performance and simplicity in mind, it provides a clean foundation without unnecessary code or bloated features, making it easy to customize and extend.

The theme includes carefully crafted templates and patterns for essential pages such as the homepage, about, contact, blog, and archives, offering a solid starting point for business websites while remaining flexible enough for many other projects.

Mroya fully supports the WordPress Site Editor and follows modern development best practices, including responsive layouts, semantic markup and accessibility considerations.

Additional functionality, including advanced GSAP-powered animations, can be added through an optional premium companion plugin while keeping the core theme lightweight.

== AI agent support ==

Mroya includes AGENTS.md to guide AI coding assistants in both theme development and site customization. Use the Site Editor or a child theme for site-specific changes. CONTRIBUTING.md explains the development workflow for the complete Git repository. The theme does not require AI services or development tools and does not send site data to AI services.

== Installation ==

1. In your admin panel, go to "Appearance > Themes" and click the "Add New" button.
2. Click "Upload Theme" and "Choose File", then select the theme's .zip file. Click "Install Now".
3. Click "Activate" to use your new theme right away.
4. Navigate to "Appearance > Editor" in your admin panel and customize to taste.

== Frequently Asked Questions ==

= Is Mroya Animations required? =

No. Mroya works independently of the plugin. The optional theme-specific animation effects use Mroya Animations 4.0.0 or a compatible build exposing gsap, ScrollTrigger and isActive() through window.MroyaAnimations. Without this interface the theme skips these effects. Child themes manage their own custom animation integrations.

= How do I show my blog posts on a separate page? =

By default, Mroya displays a ready-made landing page. To use your own homepage and a separate blog page:

1. Go to "Pages > Add New" and create two pages, for example "Home" and "Blog". Leave "Blog" empty.
2. Edit the "Home" page: add your content, or insert the "Default home page" pattern to keep the landing page design. In the page settings, select the "Blank template (style 2)" template and publish the page.
3. Go to "Settings > Reading", select "A static page", then choose "Home" as the Homepage and "Blog" as the Posts page. Save the changes.
4. Go to "Appearance > Editor > Templates" and open the "Blog Home" template.
5. In the template settings, open the design (or "Replace template") options and select "Blog home template".
6. Click "Save".

== Copyright ==

Mroya WordPress Theme, (C) 2026 Uladzimir Kulesh.
Mroya is distributed under the terms of the GNU GPL.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details. The full license text is included in LICENSE.txt.

== Images ==

Title: screenshot.png
Author: Uladzimir Kulesh (https://mroya.eu/)
License: CC0 1.0 Universal - dedicated to the public domain by the author.
License URL: https://creativecommons.org/publicdomain/zero/1.0/

Title: assets/images/*.webp
Author: Uladzimir Kulesh (https://mroya.eu/)
License: CC0 1.0 Universal - dedicated to the public domain by the author.
License URL: https://creativecommons.org/publicdomain/zero/1.0/

=== Fonts ===

Inter
Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)
License: SIL Open Font License, Version 1.1
License file: assets/fonts/inter/LICENSE.txt
Source: https://rsms.me/inter/

== Icons ==

Material Design icons, Copyright Google
License: Apache License, Version 2.0
License file: licenses/Apache-2.0.txt
Source: https://github.com/google/material-design-icons
The icons are embedded in theme styles as URL-encoded SVG masks with adapted markup and rendering attributes. The icons retain their original license.
