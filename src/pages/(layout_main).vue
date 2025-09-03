<template>
	
	
	 <v-app>
	    <v-app-bar app>
	      <v-toolbar-title>layout</v-toolbar-title>
		   <v-btn to="/" text="index"></v-btn>
		  <v-btn to="/aa" text="aa"></v-btn>
	    </v-app-bar>
	
	    <v-main>
	      <router-view v-slot="{ Component }">
			  <v-fade-transition hide-on-leave>
				  <div>
					   <component :is="Component" />
				  </div>
			  </v-fade-transition>
	      
	      </router-view>
	    </v-main>
	  </v-app>
</template>

<script>
</script>

<style>
</style>