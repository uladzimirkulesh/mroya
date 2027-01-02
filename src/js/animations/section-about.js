/*-------------------------------------------------------
Section "About"
-------------------------------------------------------*/
export function sectionAbout() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--about' );

	sections.forEach( ( section ) => {
		const text = section.querySelector( '.section__text' );

		if ( text ) {
			gsap.effects.revealTextWords( text );
		}
	} );
}
