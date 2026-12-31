<?php
/**
 * Mroya functions and definitions.
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package Mroya
 * @since Mroya 1.0.0
 */

if ( ! function_exists( 'mroya_setup' ) ) :
	/**
	 * Sets up theme defaults and registers support for various WordPress features.
	 *
	 * @since Mroya 1.0.0
	 * @return void
	 */
	function mroya_setup() {
		// Remove theme support for the core WordPress patterns.
		remove_theme_support( 'core-block-patterns' );
	}
endif;
add_action( 'after_setup_theme', 'mroya_setup' );

if ( ! function_exists( 'mroya_assets' ) ) :
	/**
	 * Enqueue styles and scripts.
	 *
	 * @since Mroya 1.0.0
	 * @return void
	 */
	function mroya_assets() {
		$suffix  = defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG ? '' : '.min';
		$version = wp_get_theme( get_template() )->get( 'Version' );

		// Enqueue main stylesheet.
		wp_enqueue_style(
			'mroya-style',
			get_parent_theme_file_uri( 'style' . $suffix . '.css' ),
			array(),
			$version
		);
		wp_style_add_data(
			'mroya-style',
			'path',
			get_parent_theme_file_path( 'style' . $suffix . '.css' )
		);

		// Hide the uninitialized sidebar before the first paint, then allow its fallback once the DOM is ready.
		wp_enqueue_script( 'mroya-sidebar-bootstrap', false, array(), $version, false );
		wp_add_inline_script(
			'mroya-sidebar-bootstrap',
			'if (document.readyState === "loading") {' .
			'document.documentElement.classList.add("mroya-sidebar-pending");' .
			'document.addEventListener("DOMContentLoaded", function () {' .
			'document.documentElement.classList.remove("mroya-sidebar-pending");' .
			'}, { once: true });' .
			'}'
		);

		// Enqueue screen scripts.
		wp_enqueue_script(
			'mroya-screen',
			get_parent_theme_file_uri( 'assets/js/screen' . $suffix . '.js' ),
			array(
				'wp-i18n',
			),
			$version,
			true
		);

		/**
		 * Enqueue styles and scripts only for the parent theme
		 * and only if the Mroya Premium plugin is installed
		 * and activated.
		 */
		if ( ! is_child_theme() && wp_script_is( 'mroya-animations-screen', 'registered' ) ) {
			// Animations stylesheet.
			wp_enqueue_style(
				'mroya-animations',
				get_parent_theme_file_uri( 'assets/css/animations' . $suffix . '.css' ),
				array(
					'mroya-style',
					'mroya-animations-screen',
				),
				$version
			);
			wp_style_add_data(
				'mroya-animations',
				'path',
				get_parent_theme_file_path( 'assets/css/animations' . $suffix . '.css' )
			);

			// Animations scripts.
			wp_enqueue_script(
				'mroya-animations',
				get_parent_theme_file_uri( 'assets/js/animations' . $suffix . '.js' ),
				array(
					'mroya-screen',
					'mroya-animations-screen',
				),
				$version,
				true
			);
		}

		wp_set_script_translations( 'mroya-screen', 'mroya' );
	}
endif;
add_action( 'wp_enqueue_scripts', 'mroya_assets' );

if ( ! function_exists( 'mroya_editor_style' ) ) :
	/**
	 * Enqueues editor styles.
	 *
	 * @since Mroya 1.0.0
	 * @return void
	 */
	function mroya_editor_style() {
		$suffix = defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG ? '' : '.min';

		$editor_styles = array(
			'style' . $suffix . '.css',
			'assets/css/editor' . $suffix . '.css',
		);

		add_editor_style( $editor_styles );
	}
endif;
add_action( 'after_setup_theme', 'mroya_editor_style' );

if ( ! function_exists( 'mroya_editor_assets' ) ) :
	/**
	 * Enqueue scripts in the editors.
	 *
	 * @since Mroya 1.0.0
	 * @return void
	 */
	function mroya_editor_assets() {
		$suffix = defined( 'SCRIPT_DEBUG' ) && SCRIPT_DEBUG ? '' : '.min';

		$src     = 'assets/js/editor' . $suffix . '.js';
		$version = wp_get_theme( get_template() )->get( 'Version' );

		if ( is_child_theme() && file_exists( get_stylesheet_directory() . '/' . $src ) ) {
			$version = wp_get_theme()->get( 'Version' );
		}

		wp_enqueue_script(
			'mroya-editor',
			get_theme_file_uri( $src ),
			array(
				'wp-blocks',
				'wp-dom-ready',
				'wp-i18n',
			),
			$version,
			true
		);

		wp_set_script_translations( 'mroya-editor', 'mroya' );
	}
endif;
add_action( 'enqueue_block_editor_assets', 'mroya_editor_assets' );

if ( ! function_exists( 'mroya_template_part_areas' ) ) :
	/**
	 * Registers template part areas.
	 *
	 * @since Mroya 1.0.0
	 *
	 * @param array $areas Existing template part areas.
	 * @return array Modified template part areas.
	 */
	function mroya_template_part_areas( array $areas ) {
		$areas[] = array(
			'area'        => 'page-header',
			'area_tag'    => 'header',
			'label'       => esc_html__( 'Page header', 'mroya' ),
			'description' => esc_html__( 'Header area for archive pages.', 'mroya' ),
			'icon'        => 'layout',
		);

		return $areas;
	}
endif;
add_filter( 'default_wp_template_part_areas', 'mroya_template_part_areas' );

if ( ! function_exists( 'mroya_register_block_pattern_categories' ) ) :
	/**
	 * Registers block pattern categories.
	 *
	 * @since Mroya 1.0.0
	 * @return void
	 */
	function mroya_register_block_pattern_categories() {
		register_block_pattern_category(
			'mroya_page_headers',
			array(
				'label'       => esc_html__( 'Page Headers', 'mroya' ),
				'description' => esc_html__( 'A collection of archive header patterns.', 'mroya' ),
			)
		);

		register_block_pattern_category(
			'mroya_pages',
			array(
				'label'       => esc_html__( 'Pages', 'mroya' ),
				'description' => esc_html__( 'A collection of full page layouts.', 'mroya' ),
			)
		);

		register_block_pattern_category(
			'mroya_sections',
			array(
				'label'       => esc_html__( 'Sections', 'mroya' ),
				'description' => esc_html__( 'A collection of section patterns.', 'mroya' ),
			)
		);
	}
endif;
add_action( 'init', 'mroya_register_block_pattern_categories', 9 );

if ( ! function_exists( 'mroya_related_posts' ) ) :
	/**
	 * Filters the Query Loop arguments to display related posts.
	 *
	 * @since Mroya 1.0.0
	 *
	 * @param array     $query Query vars.
	 * @param \WP_Block $block Block instance.
	 * @return array
	 */
	function mroya_related_posts( $query, \WP_Block $block ) {
		$block_context_query = $block->context['query'] ?? array();

		if ( ( $block_context_query['blockName'] ?? '' ) !== 'related-posts' ) {
			return $query;
		}

		if ( ! is_singular( 'post' ) ) {
			return $query;
		}

		$current_post_id = get_queried_object_id();

		if ( ! $current_post_id ) {
			return $query;
		}

		$post_categories = wp_get_post_categories( $current_post_id );

		if ( ! is_wp_error( $post_categories ) && ! empty( $post_categories ) ) {
			$query['category__in'] = $post_categories;
		}

		$query['post__not_in'] = array_values(
			array_unique(
				array_merge(
					(array) ( $query['post__not_in'] ?? array() ),
					array( $current_post_id )
				)
			)
		);

		return $query;
	}
endif;
add_filter( 'query_loop_block_query_vars', 'mroya_related_posts', 10, 2 );

// Load theme info file.
require get_template_directory() . '/inc/theme-info.php';
