/*-------------------------------------------------------
Section "Contacts"
-------------------------------------------------------*/
export function sectionContacts() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--contacts' );

	sections.forEach( ( section ) => {
		const text = section.querySelector( '.section__text' );

		if ( text ) {
			gsap.effects.revealTextWords( text );
		}
	} );
}
