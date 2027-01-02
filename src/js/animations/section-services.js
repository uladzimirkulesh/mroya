import { markTargets } from './reveal';

/*-------------------------------------------------------
Section "Services"
-------------------------------------------------------*/
export function sectionServices() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--services' );

	sections.forEach( ( section ) => {
		const servicesList = section.querySelector( '.services-list' );
		const items = servicesList?.querySelectorAll( '.services-list__item' );

		// Let's animate
		if ( servicesList ) {
			items.forEach( ( item ) => {
				animateItem( item );
			} );
		}
	} );

	// Animate item
	function animateItem( item ) {
		const separator = item.querySelector( '.wp-block-separator' );
		if ( ! separator ) {
			return;
		}

		// Let's animate
		const tl = gsap.timeline( {
			scrollTrigger: {
				trigger: item,
				start: window.MroyaAnimations.getConfig().scrollTrigger.start,
				toggleActions: 'play none none none',
				once: true,
			},
		} );

		// Initial state of the vertical line. The context restores both the
		// custom property and this theme-owned class.
		markTargets( [ item ], 'mroya-theme-services-animated' );
		gsap.set( item, {
			'--services-line-scale': 0,
		} );

		// Horizontal line
		tl.fromTo(
			separator,
			{
				scaleX: 0,
				transformOrigin: 'left center',
			},
			{
				scaleX: 1,
				duration: 1.2,
			},
		);

		// Vertical line starts at 50%
		tl.to(
			item,
			{
				'--services-line-scale': 1,
				duration: 0.9,
			},
			'<0.3',
		);
	}
}
