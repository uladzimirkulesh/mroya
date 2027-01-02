import * as Animate from './animations/index';

const root = document.documentElement;

// Animations owned by the theme, not by the plugin helpers.
const animations = [
	Animate.pageArchive,
	Animate.pageSingular,
	Animate.sectionAbout,
	Animate.sectionAwards,
	Animate.sectionClients,
	Animate.sectionContact,
	Animate.sectionContacts,
	Animate.sectionFeatures,
	Animate.sectionHero,
	Animate.sectionHero2,
	Animate.sectionHero3,
	Animate.sectionKeepReading,
	Animate.sectionMission,
	Animate.sectionServices,
	Animate.sectionTeam,
	Animate.sectionTestimonials,
];

function init() {
	const api = window.MroyaAnimations;
	if ( ! api?.gsap?.matchMedia || ! api.ScrollTrigger || typeof api.isActive !== 'function' ) {
		return;
	}

	const { gsap } = api;
	const media = gsap.matchMedia();

	// Register even if the plugin starts with reduced motion enabled.
	media.add( '(prefers-reduced-motion: no-preference)', () => {
		let context;
		let failed = false;
		let disposed = false;

		function cleanup() {
			if ( context ) {
				context.revert();
				context = undefined;
			}
		}

		function sync() {
			if ( disposed ) {
				return;
			}

			// The plugin may become unavailable after its initial setup.
			if ( ! api.isActive() ) {
				cleanup();
				return;
			}

			if ( context || failed ) {
				return;
			}

			context = gsap.context( () => {} );

			context.add( () => {
				try {
					animations.forEach( ( fn ) => fn() );
				} catch ( error ) {
					failed = true;
					console.error( error );
				}
			} );

			// Revert partially initialized effects without changing plugin state.
			if ( failed ) {
				cleanup();
			}
		}

		// Observe the documented availability class, not internal plugin events.
		const observer = new window.MutationObserver( sync );
		observer.observe( root, {
			attributes: true,
			attributeFilter: [ 'class' ],
		} );

		// Let the plugin finish processing the motion change first. The theme
		// context is independent of the media context so it can be reverted
		// when the plugin becomes unavailable without a media-query change.
		window.queueMicrotask( sync );

		return () => {
			disposed = true;
			observer.disconnect();
			cleanup();
		};
	} );
}

// Wait for fonts (text line splitting depends on them), but not forever.
function whenFontsReady() {
	if ( ! document.fonts?.ready ) {
		return Promise.resolve();
	}

	return Promise.race( [
		document.fonts.ready,
		new Promise( ( resolve ) => setTimeout( resolve, 1000 ) ),
	] );
}

function animate() {
	whenFontsReady().then( init );
}

/*-------------------------------------------------------
Start on DOM ready
-------------------------------------------------------*/
if ( document.readyState === 'loading' ) {
	document.addEventListener( 'DOMContentLoaded', animate );
} else {
	animate();
}

// Images change the layout, so recalculate the scroll positions once loaded.
window.addEventListener( 'load', () => {
	const api = window.MroyaAnimations;
	if ( api?.isActive?.() ) {
		api.ScrollTrigger.refresh();
	}
} );
