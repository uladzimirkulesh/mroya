/*-------------------------------------------------------
Setting "border-radius" value for images figure element
-------------------------------------------------------*/
export function setFigureBorderRadius() {
	const imgFigures = document.querySelectorAll( '.wp-block-image, .wp-block-post-featured-image' );
	const figureStyles = [];

	// Read all image styles before changing the figure styles.
	imgFigures.forEach( ( imgFigure ) => {
		const img = imgFigure.querySelector( 'img' );
		if ( img ) {
			figureStyles.push( {
				imgFigure,
				borderRadius: window.getComputedStyle( img ).borderRadius,
			} );
		}
	} );

	figureStyles.forEach( ( { imgFigure, borderRadius } ) => {
		imgFigure.style.borderRadius = borderRadius;
	} );
}
