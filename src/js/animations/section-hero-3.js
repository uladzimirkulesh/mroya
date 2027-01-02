/*-------------------------------------------------------
Section "Hero (style 3)"
-------------------------------------------------------*/
export function sectionHero3() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--hero-3' );

	sections.forEach( ( section ) => {
		const img = section.querySelector( '.wp-block-cover__image-background' );

		if ( img ) {
			gsap.effects.parallax( img, {
				yFrom: 0,
				yTo: 5,
				scaleFrom: 1,
				scaleTo: 1.04,
				parent: section,
				start: 'top top',
			} );
		}
	} );
}
