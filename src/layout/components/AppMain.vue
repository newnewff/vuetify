<template>
  <section class="app-main">
    <router-view v-slot="{ Component, route }">
      <transition name="fade-transform" mode="out-in">
        <keep-alive :include="tagsViewStore.cachedViews">
          <component v-if="!route.meta.link" :is="Component" :key="route.path"/>
        </keep-alive>
      </transition>
    </router-view>
    <iframe-toggle />
    <copyright />
  </section>
</template>

<script setup>
import copyright from "./Copyright/index"
import iframeToggle from "./IframeToggle/index"
import useTagsViewStore from '@/store/modules/tagsView'

const route = useRoute()
const tagsViewStore = useTagsViewStore()

onMounted(() => {
  addIframe()
})

watchEffect(() => {
  addIframe()
})

function addIframe() {
  if (route.meta.link) {
    useTagsViewStore().addIframeView(route)
  }
}
</script>

<style lang="scss" scoped>
.app-main {
  /* 50= navbar  50  */
  min-height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow: hidden;
}

.app-main:has(.copyright) {
  padding-bottom: 36px;
}

.fixed-header + .app-main {
  padding-top: 50px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    min-height: calc(100vh - 84px);
  }

  .fixed-header + .app-main {
    padding-top: 84px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 6px;
  }
}

::-webkit-scrollbar {
  width: 14px;
  //height: 12px;
  
}

::-webkit-scrollbar-track {
  background-color: #f1f1f1;
	
}

::-webkit-scrollbar-thumb {
	border:3px solid transparent;
 // background-color: #c0c0c0;
 background-color:transparent;
  border-radius: 20px;
  box-shadow:12px 0px 0 #8B8B8B inset;

}
::-webkit-scrollbar-thumb:hover {
     box-shadow:12px 0px 0 rgba(104,104,104) inset;
}

::-webkit-scrollbar-thumb:active {
    box-shadow:12px 0px 0 rgba(88,88,88) inset;
}
::-webkit-scrollbar-button{
	width:9px;
	height:9px;
	
	background-color: #FCFCFC;
	
}
/* 上箭头按钮（垂直滚动条） */
::-webkit-scrollbar-button:vertical:start:decrement {
  /* 可单独设置上箭头颜色 */
   background-position: center 4px;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='rgb(120, 120, 120)'><polygon points='50,00 0,50 100,50'/></svg>");
}
::-webkit-scrollbar-button:vertical:start:decrement:hover{
	background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='rgb(104, 104, 104)'><polygon points='50,00 0,50 100,50'/></svg>");
}
::-webkit-scrollbar-button:vertical:start:decrement:active {
	background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='rgb(88, 88, 88)'><polygon points='50,00 0,50 100,50'/></svg>");
}

/* 下箭头按钮（垂直滚动条） */
::-webkit-scrollbar-button:vertical:end:increment {
  /* 可单独设置下箭头颜色 */
      background-position: center center;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='rgb(120, 120, 120)'><polygon points='0,0 100,0 50,50'/></svg>");
}
::-webkit-scrollbar-button:vertical:end:increment:hover{
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='rgb(104, 104, 104)'><polygon points='0,0 100,0 50,50'/></svg>");
}
::-webkit-scrollbar-button:vertical:end:increment:active{
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='rgb(88, 88, 88)'><polygon points='0,0 100,0 50,50'/></svg>");
}


/* 左箭头按钮（水平滚动条） */
::-webkit-scrollbar-button:horizontal:start:decrement {
  color: #ffff00;
}

/* 右箭头按钮（水平滚动条） */
::-webkit-scrollbar-button:horizontal:end:increment {
  color: #ff00ff;
}


</style>

