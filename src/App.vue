<template>
	<v-app>
	  <v-main>
	    <router-view />
	  </v-main>
	</v-app>

</template>

<script setup>
//import useSettingsStore from '@/store/modules/settings'
//mport { handleThemeStyle } from '@/utils/theme'

onMounted(() => {
  nextTick(() => {
    // 初始化主题样式
    //handleThemeStyle(useSettingsStore().theme)
  })
})

</script>
