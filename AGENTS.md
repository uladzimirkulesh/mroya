# Mroya instructions for AI agents

Mroya is a standalone WordPress block theme maintained by Mroya Studio and distributed through WordPress.org. It also serves as a parent theme. Read this file before changing the theme or building on it.

## Choose the working context

- **Upstream theme development:** Work in the complete Mroya Git repository and follow the development, verification, and release rules below.
- **Site customization:** Work in the site's own customization layer or child theme when Mroya is installed as a parent theme. Follow the site customization rules below.
- Inspect the actual files and active theme before assuming which context applies. The installed ZIP includes source and compiled assets but does not contain all development configuration or lock files.
- Read `readme.txt`, `CONTRIBUTING.md`, and `changelog.txt` where available. In the complete repository, also read the relevant architecture notes in `README.md`. Check the supported WordPress and PHP versions in `style.css` (or its source, `src/scss/style.scss`) and `readme.txt`.

## Site customization

- Prefer the Site Editor, Global Styles, block settings, patterns, and Additional CSS for site-specific changes. Use a child theme for persistent file-based customizations.
- Keep Mroya's installed parent theme unchanged unless the site owner explicitly requests direct editing after being warned that a theme update can overwrite those changes. Do not modify WordPress Core or other themes or plugins without authorization.
- For a child theme, use `Template: mroya` in its stylesheet header and a distinct theme slug, text domain, and prefix for its own code. Use native WordPress overrides for `theme.json`, templates, parts, patterns, and styles where supported.
- Saved templates, template parts, and Global Styles in the site database can override theme files. Check the active customization layer before changing files. Do not reset or delete saved customizations without explicit approval.
- Do not assume Git, Node.js, npm, Composer, PHPCS, ESLint, or WP-CLI are available on an installed site. The theme runs without these development tools. If a Mroya source change needs rebuilding or upstream contribution, use the complete repository for the matching theme version and follow `CONTRIBUTING.md`.
- Test in a local or staging environment before deploying. Preserve existing site content and customizations. Ask for approval before production changes, plugin installation, data modification, destructive operations, or publication.
- Do not request, store, or expose credentials, API keys, database dumps, private logs, or personal data in code, documentation, commits, or support requests. Never send site data to an external service without authorization.

## Upstream repository boundaries

- Preserve existing user changes. Work on a dedicated branch and never change `main` directly.
- Obtain explicit approval before modifying another repository, updating dependencies, or changing product versions.
- Pull requests, merges, branch deletion, force pushes, tags, releases, and publication require explicit approval.
- Keep changes focused on the agreed task. Check the current repository state and existing architecture before editing.

## WordPress architecture

- Prefer native WordPress APIs, block supports, and declarative configuration. Keep presentation in the theme. Avoid plugin territory, hidden telemetry, unnecessary external requests, and mandatory paid dependencies.
- Keep setup, hooks, and asset registration in `functions.php` and focused PHP modules in `inc/`. Scope admin assets to their screens and query filters to their intended blocks.
- Follow WordPress Coding Standards and existing PHPDoc conventions. Use `mroya_` for upstream functions and `MROYA_` for constants. Validate and sanitize input, check permissions where applicable, and escape output for its context.
- Preserve GPL-compatible licensing and asset attribution. Review WordPress.org requirements and archive contents for distribution changes.

## Design and block markup

- Define global settings, presets, tokens, and styles in `theme.json`. Reuse WordPress custom properties. Check runtime support independently of JSON schema references.
- Keep block and section variations in `styles/blocks/` and `styles/sections/`. Use SCSS for additional selectors, states, and responsive rules.
- Compose HTML templates in `templates/` and parts in `parts/`. Keep names and registrations aligned with `theme.json`.
- Use PHP patterns in `patterns/` for reusable compositions and translatable content. Follow the upstream `mroya/` namespace and existing `template-`, `page-`, `page-header-`, `section-`, and `hidden-` conventions. Preserve categories and inserter metadata.
- Trace shared references before editing. Preserve serialized block attributes, matching HTML, nesting, semantic headings, and saved Site Editor customizations. Avoid unrelated markup formatting.

## Child themes and compatibility

- Preserve `function_exists()` guards, hook priorities and arguments, asset handles, loading order, and versioning semantics.
- Keep template names, pattern and variation slugs, preset identifiers, CSS classes, and custom properties compatible with existing content and child themes.
- Preserve resource ownership. Parent assets use `get_parent_theme_file_uri()` and `get_parent_theme_file_path()`. Parent modules and pattern resources use template directory APIs. Keep child overrides available where `get_theme_file_uri()` is used.
- Consider both standalone and child theme activation. Do not inspect unrelated child theme repositories without permission.
- Prefer documented WordPress extension mechanisms over new custom APIs. Document changes to public interfaces and provide a migration path when compatibility cannot be preserved.

## JavaScript and Sass

- Use ES modules in `src/js/`. Keep frontend helpers and layout behavior in `screen.js` and its modules, editor changes in `editor.js`, and optional animations in `animations.js` and `animations/`.
- Prefer browser and WordPress APIs. Declare WordPress script dependencies when enqueueing. Handle missing elements safely and avoid unnecessary globals and listeners.
- Use `@use` in `src/scss/`. Keep partials in `base/`, `blocks/`, `layout/`, `patterns/`, `animations/`, and `tools/`. Scope selectors and keep specificity low.
- Keep the theme header in the `/*!` comment in `src/scss/style.scss`. Use `editor.scss`, `admin.scss`, and `animations.scss` for their respective contexts.

## Accessibility and performance

- Keep essential content accessible with JavaScript disabled. Preserve keyboard navigation, visible focus, responsive layouts, and frontend and editor consistency.
- Consider LCP, INP, and CLS. Review asset loading, avoid forced reflows, and reserve space to prevent layout shifts. Measure before and after performance changes under comparable conditions where practical.
- Analyze dependencies and affected contexts before disabling any WordPress Core resource.

## Mroya Animations

Mroya Animations is an independent, optional product. Mroya works without the plugin. Mroya 2.4.0 uses the `window.MroyaAnimations` API from Mroya Animations 4.0.0 for its own optional animation assets. It currently loads these assets only when no child theme is active and the `mroya-animations-screen` script is registered. The theme observes changes to the root class and checks `isActive()` before using the plugin’s `gsap` and `ScrollTrigger`, owns its custom GSAP context, and applies initial states only to initialized targets. Child themes own their custom animation integrations.

- Before changing the integration, obtain authorization for any cross-repository inspection and review the current plugin documentation and relevant source.
- Use documented public plugin interfaces and native GSAP APIs. Do not duplicate GSAP, Lenis, or plugin functionality. Keep these dependencies out of the main frontend bundle.
- Verify script and style dependencies separately. Keep content accessible without the plugin, without JavaScript, during initialization failures, and with reduced motion enabled.
- Do not install, purchase, or activate the plugin automatically.

## Build and localization (upstream repository)

- Follow `package.json`, `build.js`, and `CONTRIBUTING.md`. Edit sources under `src/`. Never hand-edit generated CSS, JavaScript, or POT files.
- After JS or SCSS changes, run `npm run build` (esbuild and Sass). Review and include relevant tracked regular and minified outputs in `assets/js/`, `assets/css/`, and root `style.css` and `style.min.css`. Preserve both `SCRIPT_DEBUG` modes.
- Use `npm run watch` for continuous builds. `npm run build:all` also regenerates the POT file.
- Use WordPress translation APIs and the upstream `mroya` domain. Preserve translation context, translator comments, and script translation registration.
- After translatable string changes, run `npm run i18n:pot` for `languages/mroya.pot`. Use `npm run i18n:update`, `npm run i18n:mo`, and `npm run i18n:json` for existing translations as applicable. These commands require WP-CLI i18n support.

## Verification and documentation

- In the complete repository, check changed PHP files with `php -l` and run `npm run lint:php` (PHPCS with WordPress Coding Standards). Use `npm run lint:js` for JavaScript and `npm run format:check` for Prettier. Check JSON syntax and schema compatibility.
- Follow `phpcs.xml.dist`, `eslint.config.mjs`, `.prettierrc.cjs`, `.prettierignore`, and `.gitattributes`. Use `npm run lint:all` for combined checks. Review the scope of `npm run lint:js:fix`, `npm run lint:php:fix`, and `npm run format` before using them.
- Review the full diff and run `git diff --check` when Git is available. Skip asset builds and translation generation for documentation-only changes. For an installed theme or child theme, use the tests supported by that project.
- Report automated results separately from manual tests and clearly identify checks that were not performed. Where relevant, cover frontend and Site Editor behavior, block validation, pattern insertion, desktop and mobile, keyboard access, reduced motion, JavaScript disabled, parent and child themes, plugin states, both debug asset modes, and console and PHP errors.
- Update relevant documentation when architecture, build workflows, or extension mechanisms change. Follow the existing changelog format for approved releases.
- For an upstream release, verify supported versions, generated assets, translations, licensing, Theme Check results, and the contents of the installable ZIP. Never publish without the maintainer's explicit approval.
