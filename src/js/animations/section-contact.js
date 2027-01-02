/*-------------------------------------------------------
Section "Contact"
-------------------------------------------------------*/
export function sectionContact() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--contact' );

	sections.forEach( ( section ) => {
		const img = section.querySelector( '.wp-block-cover__image-background' );

		if ( img ) {
			gsap.effects.parallax( img, { parent: section } );
		}
	} );
}
