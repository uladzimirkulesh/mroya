import { prepareReveal } from './reveal';

/*-------------------------------------------------------
Section "Awards"
-------------------------------------------------------*/
export function sectionAwards() {
	const { gsap, ScrollTrigger } = window.MroyaAnimations;
	const sections = gsap.utils.toArray( '.section--awards' );

	sections.forEach( ( section ) => {
		const awardsBlock = section.querySelector( '.awards-list' );
		const awards = awardsBlock ? prepareReveal( awardsBlock.children ) : [];

		if ( ! awards.length ) {
			return;
		}

		const context = gsap.context();

		ScrollTrigger.create( {
			trigger: awardsBlock,
			start: window.MroyaAnimations.getConfig().scrollTrigger.start,
			toggleActions: 'play none none none',
			onEnter: context.add( null, () => {
				gsap.effects.fadeInUp( awards );
			} ),
			once: true,
		} );
	} );
}
