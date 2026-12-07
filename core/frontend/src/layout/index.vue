<template>
	<n-layout class="app-layout" :has-sider="!isMobileNav">
		<sidebar v-if="!isMobileNav"></sidebar>
		<n-layout
			class="app-layout-main"
			:content-style="{ position: 'relative', paddingTop: '48px' }"
			@scroll="handleScroll">
			<app-header :top="scrollTop"></app-header>
			<app-main></app-main>
		</n-layout>
		<mobile-nav-drawer></mobile-nav-drawer>
	</n-layout>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/store'
import { useResponsive } from '@/hooks/useResponsive'
import { Sidebar, AppHeader, AppMain, MobileNavDrawer } from './components'

const globalStore = useGlobalStore()

const { isMobileNavOpen } = storeToRefs(globalStore)

const { isMobileNav } = useResponsive()

const scrollTop = ref(0)

const handleScroll = (e: Event) => {
	scrollTop.value = (e.target as HTMLElement).scrollTop || 0
}

// Keep the mobile drawer from trapping the app when the viewport grows back
// to a desktop width and the persistent sidebar reappears.
watch(isMobileNav, value => {
	globalStore.syncViewport(value)
})

// Escape always closes the drawer even when focus sits outside it.
const handleKeydown = (event: KeyboardEvent) => {
	if (event.key === 'Escape' && isMobileNavOpen.value) {
		globalStore.closeMobileNav()
	}
}

onMounted(() => {
	window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
	window.removeEventListener('keydown', handleKeydown)
})
</script>

<style lang="scss" scoped>
.app-layout {
	width: 100%;
	height: 100%;
}

.app-layout-main {
	min-width: 0;
}
</style>
