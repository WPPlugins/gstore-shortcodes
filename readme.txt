=== GStore Tools ===
Contributors: gmetidotcom
Tags: shortcodes, woocommerce, elementor, gstore
Requires at least: 6.4
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Shortcodes, live search and shop filters for the GStore theme.

== Description ==

Companion plugin for the GStore theme. It uses the theme's own design and texts (Appearance › Store texts). It only works with GStore active.

* Live search: suggestions with photo and price while you type in the header search (product name, SKU and tags). With TranslatePress, results come translated and with the URL of the page language.
* Shop filters in the shop sidebar: price ranges and a min/max form, product attributes, average rating, in stock and on sale, each with the number of products, plus the active filters with a button to remove them.
* Shortcodes for home page blocks and for header and footer pieces (below).

Home page: `[gstore_categories]` `[gstore_tiles cats="slug1,slug2"]` `[gstore_row title="..." cat="slug" type="featured|sale|new" limit="10" link=""]` `[gstore_link page="shop" text="..."]` `[gstore_email]`

Header and footer (Elementor Header & Footer Builder): `[gstore_burger]` `[gstore_deliver]` `[gstore_search]` `[gstore_lang]` `[gstore_account]` `[gstore_orders]` `[gstore_cart]` `[gstore_nav]` `[gstore_menu location="footer_1"]` `[gstore_footer_cats]` `[gstore_pay_icons]` `[gstore_year]` `[gstore_breadcrumb]`

The plugin does not connect to any external service and does not collect data.

== Installation ==

1. Activate the GStore theme.
2. In Plugins › Add New Plugin, search for GStore Tools, install it and activate it.
3. Add the shortcodes to your pages or to your Elementor header and footer templates.

== Changelog ==

= 1.1.0 =
* Live search and shop filters (price, attributes, rating, stock and sale, with real counts), moved here from the GStore theme 1.1.3 (WordPress.org review). The counts are cached and refreshed when products change.
* The styles of the home page blocks, the live search and the filters are now in the plugin.
* Default texts for the home page blocks ("See more", "See all in", product counts) are part of the plugin.
* On small screens the live search suggestions use the full width of the screen.
* Spanish (es_ES) translation included.
* [gstore_email] shows nothing when the store has no contact email (the theme no longer uses the administrator email).

= 1.0.1 =
* All shortcode output is escaped.

= 1.0.0 =
* First release: the shortcodes that were part of the GStore theme.