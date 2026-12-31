import { revealBatch } from './reveal';

/*-------------------------------------------------------
Section "Team"
-------------------------------------------------------*/
export function sectionTeam() {
	const sections = gsap.utils.toArray( '.section--team' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.members-list__item' );

		if ( cards?.length ) {
			revealBatch( cards );
		}
	} );
}
