import vue from '@vitejs/plugin-vue'

import createAutoImport from './auto-import'
import createSvgIcon from './svg-icon'
import createCompression from './compression'
import createSetupExtend from './setup-extend'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import Components from 'unplugin-vue-components/vite'
import Fonts from 'unplugin-fonts/vite'
import VueRouter from 'unplugin-vue-router/vite'

export default function createVitePlugins(viteEnv, isBuild = false) {
    const vitePlugins = [VueRouter(),vue({template: { transformAssetUrls },})]
    vitePlugins.push(createAutoImport())
	vitePlugins.push(createSetupExtend())
    vitePlugins.push(createSvgIcon(isBuild))
	isBuild && vitePlugins.push(...createCompression(viteEnv))
	vitePlugins.push(Vuetify({
	  autoImport: true,
	  styles: {
	    configFile: 'src/styles/settingsVuetify.scss',
	  },
	  // iconfont: 'mdi',
	}))
	vitePlugins.push(Components())
	vitePlugins.push(Fonts({
	  fontsource: {
	    families: [
	      {
	        name: 'Roboto',
	        weights: [100, 300, 400, 500, 700, 900],
	        styles: ['normal', 'italic'],
	      },
	    ],
	  },
	}))
    return vitePlugins
}
