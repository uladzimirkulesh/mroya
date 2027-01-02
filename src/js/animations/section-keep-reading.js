import { revealBatch } from './reveal';

/*-------------------------------------------------------
Section "Keep Reading"
-------------------------------------------------------*/
export function sectionKeepReading() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--keep-reading' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.wp-block-post' );

		if ( cards?.length ) {
			revealBatch( cards );
		}
	} );
}
