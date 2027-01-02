/**
 * Mark animation targets and restore their original class state on cleanup.
 *
 * @param {Array|NodeList|HTMLCollection} targets   Elements owned by the animation.
 * @param {string}                        className Animation state class.
 * @return {Element[]} Newly marked elements.
 */
export function markTargets( targets, className ) {
	const { gsap } = window.MroyaAnimations;
	const elements = gsap.utils.toArray( targets ).filter(
		( element ) => ! element.classList.contains( className ),
	);

	gsap.context().add( () => () => {
		elements.forEach( ( element ) => element.classList.remove( className ) );
	} );

	elements.forEach( ( element ) => element.classList.add( className ) );

	return elements;
}

/**
 * Prepare only the actual reveal targets, including their cleanup.
 *
 * @param {Array|NodeList|HTMLCollection} targets Animation targets.
 * @return {Element[]} Newly marked elements.
 */
export function prepareReveal( targets ) {
	return markTargets( targets, 'mroya-theme-reveal' );
}

/**
 * Reveal a group using the plugin's native GSAP effect.
 *
 * @param {Array|NodeList|HTMLCollection} targets Animation targets.
 * @param {Object}                        options Effect options.
 */
export function revealBatch( targets, options = {} ) {
	const { gsap } = window.MroyaAnimations;
	const elements = prepareReveal( targets );

	if ( elements.length ) {
		gsap.effects.fadeInUpBatch( elements, options );
	}
}
