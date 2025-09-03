<template>
	<div>dsfsd2121</div>
	   <v-btn class="my-button" text="Click Me"></v-btn>
	  <v-icon
	       color="green-darken-2"
	       icon="mdi-account"
	       size="large"
	     ></v-icon>
		   <v-btn
		         class="ma-2"
		         color="primary"
		       >
		         Accept
		         <v-icon
		           icon="mdi-checkbox-marked-circle"
		           end
		         ></v-icon>
		       </v-btn>
			   <div >
				   <v-icon icon="md:home"></v-icon>
				    <v-icon icon="fa:fas fa-lock"></v-icon>
				      <v-icon icon="fa-lock"></v-icon>
				        <v-icon icon="fa:fas fa-trophy"></v-icon>
				   	 <i class="fa-regular fa-heart"></i>
					 <i class="fa-regular fa-heart"></i>
					
					   <v-icon icon="fa:fas fa-heart"></v-icon>
					    <v-icon icon="fa:fas fa-regular fa-heart"></v-icon>
			   </div>
			
	<v-card
	      
	        :elevation="24"
	       
	      > fdssdffds</v-card>
		  
		   <v-card style="width:300px;margin:22px"  color="teal-lighten-4"  v-scroll.self="onScroll"
		      class="overflow-y-auto"
		      max-height="400"
		    >
		      <v-banner
		        class="justify-center text-h5 font-weight-light"
		        sticky
		      >
		        Scroll Me - Method invoked
		  
		        <span
		          class="font-weight-bold"
		          v-text="scrollInvoked"
		        ></span>
		  
		        times
		      </v-banner>
		  
		      <v-card-text>
		        <div
		          v-for="n in 12"
		          :key="n"
		          class="mb-4"
		        >
		          Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi commodi earum tenetur. Asperiores dolorem placeat ab nobis iusto culpa, autem molestias molestiae quidem pariatur. Debitis beatae expedita nam facere perspiciatis. Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus ducimus cupiditate rerum officiis consequuntur laborum doloremque quaerat ipsa voluptates, nobis nam quis nulla ullam at corporis, similique ratione quasi illo!
		        </div>
		      </v-card-text>
		    </v-card>
</template>

<script setup>
	  import { useDate,useDisplay,useTheme } from 'vuetify'
	 import { ref } from 'vue'
	
	  const scrollInvoked = ref(0)
	  function onScroll () {
	    scrollInvoked.value++
	  }
	  
	  const date = useDate()
	  const display = useDisplay();
	  const theme = useTheme();
	
	
	console.log( date.format(new Date(),"keyboardDateTime24h"),display.height.value,theme.computedThemes.value,theme.current.value,theme.global.current.value)
	console.log(JSON.stringify(theme.computedThemes.value.dark.variables))
</script>

<style>
</style>

<style lang="scss">
  @use '@/styles/variables.scss';

  .my-button {
    height: variables.$button-height;
  }
</style>