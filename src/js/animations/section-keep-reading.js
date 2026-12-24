/*-------------------------------------------------------
Section "Keep Reading"
-------------------------------------------------------*/
export function sectionKeepReading() {
	const sections = gsap.utils.toArray( '.section--keep-reading' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.wp-block-post' );

		if ( cards?.length ) {
			gsap.effects.fadeInUpBatch( cards );
		}
	} );
}
