/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles

import 'vuetify/styles'
import "@mdi/font/css/materialdesignicons.min.css";
import 'material-design-icons-iconfont/dist/material-design-icons.css'

import '@fortawesome/fontawesome-free/css/all.css'


import {
	fa
} from 'vuetify/iconsets/fa'
import {
	mdi
} from 'vuetify/iconsets/mdi-svg'
import {
	md
} from 'vuetify/iconsets/md'
// Composables
import {
	createVuetify
} from 'vuetify'
import colors from 'vuetify/lib/util/colors'

const myCustomLightTheme = {
	dark: false,
	colors: {
		"background": "#121212",
		"surface": "#212121",
		"surface-bright": "#ccbfd6",
		"surface-light": "#424242",
		"surface-variant": "#c8c8c8",
		"on-surface-variant": "#000000",
		"primary": "#2196F3",
		"primary-darken-1": "#277CC1",
		"secondary": "#54B6B2",
		"secondary-darken-1": "#48A9A6",
		"error": "#CF6679",
		"info": "#2196F3",
		"success": "#4CAF50",
		"warning": "#FB8C00",
		"on-background": "#fff",
		"on-surface": "#fff",
		"on-surface-bright": "#000",
		"on-surface-light": "#fff",
		"on-primary": "#fff",
		"on-primary-darken-1": "#fff",
		"on-secondary": "#fff",
		"on-secondary-darken-1": "#fff",
		"on-error": "#fff",
		"on-info": "#fff",
		"on-success": "#fff",
		"on-warning": "#fff"
	},
	variables: {
		"border-color": "#FFFFFF",
		"border-opacity": 0.12,
		"high-emphasis-opacity": 1,
		"medium-emphasis-opacity": 0.7,
		"disabled-opacity": 0.5,
		"idle-opacity": 0.1,
		"hover-opacity": 0.04,
		"focus-opacity": 0.12,
		"selected-opacity": 0.08,
		"activated-opacity": 0.12,
		"pressed-opacity": 0.16,
		"dragged-opacity": 0.08,
		"theme-kbd": "#424242",
		"theme-on-kbd": "#FFFFFF",
		"theme-code": "#343434",
		"theme-on-code": "#CCCCCC"
	}
}
// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
	icons: {
		defaultSet: 'md',
		//  aliases,
		sets: {
			fa,
			md
		},
	},
	theme: {
		defaultTheme: 'myCustomLightTheme',
		themes: {
			myCustomLightTheme,
		},

	},
	defaults: {

	},
	locale: {
		locale: 'zhHans',
	},
})