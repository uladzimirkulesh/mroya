import { revealBatch } from './reveal';

/*-------------------------------------------------------
Section "Clients"
-------------------------------------------------------*/
export function sectionClients() {
	const sections = gsap.utils.toArray( '.section--clients' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.clients-list__item' );

		if ( cards?.length ) {
			revealBatch( cards );
		}
	} );
}
