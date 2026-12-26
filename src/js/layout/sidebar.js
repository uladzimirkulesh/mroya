/*-------------------------------------------------------
Init sidebar
-------------------------------------------------------*/
export function initSidebar() {
	const body = document.querySelector( 'body' );
	const main = body?.querySelector( 'main' );
	const sidebar = body?.querySelector( '.sidebar' );
	if ( ! sidebar || ! main ) {
		return;
	}

	// Add sidebar opener
	const sidebarOpenButton = document.createElement( 'button' );
	sidebarOpenButton.className = 'sidebar-opener';
	sidebarOpenButton.setAttribute( 'type', 'button' );
	sidebarOpenButton.setAttribute( 'aria-label', wp.i18n.__( 'Open Sidebar', 'mroya' ) );
	sidebarOpenButton.innerHTML = `<span>${ wp.i18n.__( 'Open Sidebar', 'mroya' ) }</span>`;
	main.appendChild( sidebarOpenButton );

	// Animate sidebar
	sidebar.setAttribute( 'data-sidebar', 'closed' );
	sidebarOpenButton.setAttribute( 'aria-expanded', 'false' );
	sidebarOpenButton.setAttribute( 'aria-controls', 'widgets' );

	let lastFocused = null;

	const setSidebar = ( isOpen ) => {
		const state = isOpen ? 'opened' : 'closed';
		body.setAttribute( 'data-sidebar', state );
		sidebar.setAttribute( 'data-sidebar', state );
		sidebarOpenButton.setAttribute( 'aria-expanded', String( isOpen ) );

		// Keep focus inside the sidebar while it is open
		Array.from( sidebar.parentElement.children ).forEach( ( el ) => {
			if ( el !== sidebar ) {
				el.inert = isOpen;
			}
		} );

		if ( isOpen ) {
			lastFocused = sidebarOpenButton;
			// Wait until the sidebar becomes visible
			setTimeout( () => sidebar.querySelector( '.sidebar-close a' )?.focus(), 100 );
		} else {
			lastFocused?.focus();
		}
	};

	sidebarOpenButton.addEventListener( 'click', () => setSidebar( true ) );

	sidebar.querySelectorAll( '.sidebar-close a, .sidebar__overlay' ).forEach( ( el ) => {
		el.addEventListener( 'click', ( e ) => {
			e.preventDefault();
			setSidebar( false );
		} );
	} );

	document.addEventListener( 'keydown', ( e ) => {
		if ( e.key === 'Escape' && sidebar.getAttribute( 'data-sidebar' ) === 'opened' ) {
			setSidebar( false );
		}
	} );

	// Hide sidebar opener
	const footer = document.querySelector( '.footer' );
	if ( ! footer ) {
		return;
	}

	const observer = new IntersectionObserver(
		( entries ) => {
			entries.forEach( ( entry ) => {
				if ( entry.isIntersecting ) {
					sidebarOpenButton.classList.add( 'hidden' );
				} else {
					sidebarOpenButton.classList.remove( 'hidden' );
				}
			} );
		},
		{
			root: null,
			threshold: 0,
			rootMargin: '0px 0px -10px 0px',
		},
	);

	observer.observe( footer );
}
