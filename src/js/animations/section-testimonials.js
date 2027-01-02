import { revealBatch } from './reveal';

/*-------------------------------------------------------
Section "Testimonials"
-------------------------------------------------------*/
export function sectionTestimonials() {
	const { gsap } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--testimonials' );

	sections.forEach( ( section ) => {
		const cards = section.querySelectorAll( '.testimonials-list__item' );

		if ( cards?.length ) {
			revealBatch( cards );
		}
	} );
}
