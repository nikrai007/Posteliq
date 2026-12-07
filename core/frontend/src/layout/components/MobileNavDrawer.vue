<template>
	<n-drawer
		id="mobile-navigation"
		v-model:show="show"
		placement="left"
		:width="drawerWidth"
		:z-index="1200"
		:trap-focus="true"
		:close-on-esc="true"
		:mask-closable="true"
		:block-scroll="true"
		:auto-focus="false"
		:content-style="{ padding: 0 }"
		:drawer-style="{ maxWidth: '86vw' }"
		aria-label="Navigation">
		<sidebar-content :is-drawer="true" @navigate="close"></sidebar-content>
	</n-drawer>
</template>

<script lang="ts" setup>
import { useWindowSize } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/store'
import SidebarContent from './SidebarContent.vue'

const globalStore = useGlobalStore()

const { isMobileNavOpen } = storeToRefs(globalStore)

const { width } = useWindowSize()

const show = computed({
	get: () => isMobileNavOpen.value,
	set: value => {
		if (value) {
			globalStore.openMobileNav()
		} else {
			globalStore.closeMobileNav()
		}
	},
})

const drawerWidth = computed(() => {
	if (!width.value) return 260
	return Math.min(280, Math.max(220, width.value * 0.76))
})

const close = () => {
	globalStore.closeMobileNav()
}
</script>
