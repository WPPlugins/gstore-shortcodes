<?php
/**
 * Piezas de la cabecera y del pie como shortcodes (para Elementor Header & Footer Builder).
 * Las funciones gstore_part_* son del tema GStore.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Atributos de un shortcode: los que no se indican quedan en null (= texto de Apariencia › Textos de la tienda).
 */
function gstore_part_atts( $defaults, $atts ) {
	return array_values( shortcode_atts( $defaults, $atts ) );
}

add_shortcode( 'gstore_burger', fn() => gstore_shortcodes_kses( gstore_part_burger() ) );
add_shortcode( 'gstore_search', fn() => gstore_shortcodes_kses( gstore_part_search() ) );
add_shortcode( 'gstore_lang', fn() => gstore_shortcodes_kses( gstore_part_lang() ) );
add_shortcode( 'gstore_deliver', fn( $a ) => gstore_shortcodes_kses( gstore_part_deliver( ...gstore_part_atts( array( 'small' => null, 'text' => null ), $a ) ) ) );
add_shortcode( 'gstore_account', fn( $a ) => gstore_shortcodes_kses( gstore_part_account( ...gstore_part_atts( array( 'text' => null ), $a ) ) ) );
add_shortcode( 'gstore_orders', fn( $a ) => gstore_shortcodes_kses( gstore_part_orders( ...gstore_part_atts( array( 'small' => null, 'text' => null ), $a ) ) ) );
add_shortcode( 'gstore_cart', fn( $a ) => gstore_shortcodes_kses( gstore_part_cart( ...gstore_part_atts( array( 'text' => null ), $a ) ) ) );
add_shortcode( 'gstore_nav', fn( $a ) => gstore_shortcodes_kses( gstore_part_nav( ...gstore_part_atts( array( 'all' => null, 'more' => null ), $a ) ) ) );
add_shortcode( 'gstore_menu', fn( $a ) => gstore_shortcodes_kses( gstore_part_menu( shortcode_atts( array( 'location' => 'footer_1' ), $a )['location'] ) ) );
add_shortcode( 'gstore_footer_cats', fn( $a ) => gstore_shortcodes_kses( gstore_part_footer_cats( shortcode_atts( array( 'limit' => 8 ), $a )['limit'] ) ) );
add_shortcode( 'gstore_pay_icons', fn() => gstore_shortcodes_kses( gstore_pay_icons() ) );
add_shortcode( 'gstore_year', fn() => '<span data-no-translation>' . esc_html( gmdate( 'Y' ) ) . '</span>' ); // El año no cambia la frase que se traduce.
add_shortcode(
	'gstore_breadcrumb',
	function () {
		if ( ! function_exists( 'woocommerce_breadcrumb' ) ) {
			return '';
		}
		ob_start();
		woocommerce_breadcrumb();
		return gstore_shortcodes_kses( (string) ob_get_clean() );
	}
);

