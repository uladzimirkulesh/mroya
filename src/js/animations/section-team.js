import { revealBatch } from './reveal';

/*-------------------------------------------------------
Section "Team"
-------------------------------------------------------*/
export function sectionTeam() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--team' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.members-list__item' );

		if ( cards?.length ) {
			revealBatch( cards );
		}
	} );
}
