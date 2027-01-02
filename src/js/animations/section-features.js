import { revealBatch } from './reveal';

/*-------------------------------------------------------
Section "Features"
-------------------------------------------------------*/
export function sectionFeatures() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--features' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.featured-list__item' );

		if ( cards?.length ) {
			revealBatch( cards );
		}
	} );
}
