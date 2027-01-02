# Contributing to Mroya

Mroya is a standalone WordPress block theme and a parent theme. Contributions should preserve native WordPress behavior, backwards compatibility, accessibility, and performance. Read [AGENTS.md](AGENTS.md) for architectural conventions and the [README](https://github.com/uladzimirkulesh/mroya#readme) for additional technical documentation.

## Which copy should I use?

- **Installed theme (ZIP or WordPress.org):** Mroya includes both source and compiled assets and runs without development tools. For site-specific changes, prefer the Site Editor, Global Styles, Additional CSS, or a child theme. Direct changes to the parent theme may be overwritten by updates.
- **Upstream development:** Use the complete [Git repository](https://github.com/uladzimirkulesh/mroya) for development, reproducible builds, and contributions. The installable archive does not contain every development configuration file or dependency lock file. The commands below apply to the complete repository.

## Development requirements

- [Node.js](https://nodejs.org/): `^22.22.2`
- [npm](https://www.npmjs.com/): `~10.9.8`
- [PHP CLI](https://www.php.net/), [Composer](https://getcomposer.org/), and [WP-CLI](https://wp-cli.org/) with i18n commands.

The verified development toolchain uses Node.js 22.22.3, npm 10.9.8, PHP CLI 8.6.0, and Composer 2.11.4. These are development tools, not runtime requirements. See the theme header in `style.css` and `readme.txt` for the supported WordPress and PHP versions.

Before installing dependencies, check the tools in the terminal you intend to use. Different shells and the VS Code integrated terminal may use different PATH settings.

```sh
node --version
npm --version
php --version
composer --version
wp --info
```

The `devEngines` section in `package.json` instructs supported npm versions to verify Node.js and npm before installing dependencies or running scripts. Unsupported versions can produce `EBADDEVENGINES` or may not enforce the check. Running Node.js directly (for example, `node build.js`) bypasses it.

## Installation

Clone the repository into the local WordPress `wp-content/themes/` directory, or use an equivalent linked development checkout.

```sh
git clone https://github.com/uladzimirkulesh/mroya.git
cd mroya
npm ci
composer install
```

Activate Mroya on a local WordPress site. Use a dedicated working branch, preserve existing user changes, and use the lock files to install the approved development dependencies rather than updating them as part of routine setup.

## PHP development tools

The `require-dev` section in `composer.json` pins PHP_CodeSniffer (PHPCS and PHPCBF) to 3.13.6 and WordPress Coding Standards (WPCS) to 3.4.1. The committed `composer.lock` also fixes the transitive versions of PHPCSExtra, PHPCSUtils, and the Dealerdirect Composer Installer. Only the installer plugin is enabled for this project; it registers WPCS and related standards with the local PHPCS installation.

Global Composer plugins can take precedence over local plugins. If any are installed, isolate Composer for each operation. For example, run the following from the theme directory in Bash or Zsh instead of the ordinary `composer install` command.

```sh
(
    unset COMPOSER COMPOSER_VENDOR_DIR COMPOSER_BIN_DIR
    tools_home=$(mktemp -d /tmp/mroya-composer.XXXXXXXX) || exit 1
    trap 'rm -rf -- "$tools_home"' EXIT
    export COMPOSER_HOME="$tools_home"
    export COMPOSER_CACHE_DIR="$tools_home/cache"
    composer install --no-interaction --prefer-dist
)
```

Composer is for development only. The Composer manifests are excluded from the installable archive by Git attributes, and the generated `vendor/` directory is ignored.

## Optional VS Code integration

If you use the `wongjn.php-sniffer` extension, open Mroya as the project root and use these project settings.

```json
{
	"phpSniffer.executablesFolder": "vendor/bin",
	"phpSniffer.standard": "phpcs.xml.dist"
}
```

## Optional animations

Test Mroya 2.4.0 with Mroya Animations 4.0.0. Do not install GSAP or Lenis in the theme. Use the plugin’s `window.MroyaAnimations` API and keep custom animation cleanup in the theme context. Test both `SCRIPT_DEBUG` modes with the plugin active, inactive and initially in reduced motion. Verify that changing motion preferences restores and recreates the theme effects.

## ESLint dependency compatibility

Mroya uses ESLint 10 with the WordPress ESLint Plugin. Temporary npm overrides are applied to `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-react` because their peer dependency ranges in the locked dependency tree do not include ESLint 10.

The overrides have been validated against Mroya's locked dependencies without disabling existing linting rules. Reconsider them when the relevant upstream plugins support the installed ESLint version. Verify clean installation, dependency compatibility, linting, and build output before removing any override.

After an approved update to development tools or dependencies, verify the versions again, run `npm ci`, `npm ls`, `npm run lint:all`, and `npm run build`, and compare the generated assets with the verified baseline. Review dependency and lock-file changes separately.

## Working with source and compiled assets

Mroya enqueues regular stylesheets and scripts in addition to the styles and scripts provided by WordPress. In production, the theme uses minified assets unless `SCRIPT_DEBUG` is enabled.

Edit the appropriate files under `src/scss/` and `src/js/`. WordPress settings and global styles belong in `theme.json` where possible. Do not edit compiled assets directly.

From the theme directory, run:

```sh
npm run build
```

This uses esbuild and Sass to regenerate the regular and minified assets in `assets/css/`, `assets/js/`, and the root `style.css` and `style.min.css`. Commit relevant generated assets alongside their sources. Both versions must remain in the distribution; test both `SCRIPT_DEBUG` modes where relevant.

Use `npm run watch` to rebuild assets when files under `src/` change. Use `npm run build:all` to build assets and then regenerate the POT file.

## Localization

Mroya is translation-ready and uses WordPress's internationalization (i18n) system. The `languages/` directory contains the POT template and may contain translation files.

- Use the `mroya` text domain for upstream translatable strings.
- In PHP, use WordPress internationalization functions with appropriate escaping, context, and plural forms.
- In JavaScript, use the `wp.i18n` API provided through the declared `wp-i18n` script dependency.
- Preserve translator comments, string context, and script translation registration. Do not edit the generated POT file manually.

After adding or modifying translatable strings or version metadata, regenerate the assets if needed, then run:

```sh
npm run i18n:pot
```

If existing PO translations are present, update them, review and translate changed strings, then generate the required MO and JavaScript JSON files. Review the effects of translation generation on the source PO files before committing.

```sh
npm run i18n:update
npm run i18n:mo
npm run i18n:json
```

The POT template alone does not require the PO, MO, or JSON steps. The commands use WP-CLI i18n support.

## Quality checks

Run the combined lint checks and review the diff before submitting a contribution.

```sh
npm run lint:all
git diff --check
```

Individual checks are `npm run lint:js`, `npm run format:check`, and `npm run lint:php`. The latter runs the locally installed PHPCS using `phpcs.xml.dist`. Check changed PHP files with `php -l` as well.

The `npm run lint:js:fix`, `npm run lint:php:fix`, and `npm run format` scripts apply changes. Review their scope before running them and avoid unrelated formatting changes.

Test affected components on a local WordPress installation, including the frontend and Site Editor, relevant responsive layouts, accessibility, and child-theme or optional-plugin integration. Record what you tested and note any limitations.

## Release packaging

Maintainers should verify matching version metadata, generated assets, localization, licenses, and Theme Check results before publishing. The installable ZIP is created with Git archive from the approved release commit:

```sh
git archive --format=zip --prefix=mroya/ --output=../mroya.zip HEAD
unzip -tq ../mroya.zip
```

Review the archive listing against `.gitattributes`. It must include the theme's required files, source and compiled assets, license and attribution files, `AGENTS.md`, and this guide. Keep dependency directories, private data, and development-only configuration out of the ZIP. GitHub's automatic source archives are not a substitute for validating the installable package.
