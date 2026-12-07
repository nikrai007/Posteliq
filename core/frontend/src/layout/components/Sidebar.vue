<template>
	<n-layout-sider
		collapse-mode="width"
		:collapsed="isCollapse"
		:width="200"
		:collapsed-width="64"
		:content-style="{
			display: 'flex',
			flexDirection: 'column',
			height: '100%',
			overflow: 'hidden',
		}">
		<sidebar-content :collapsed="isCollapse"></sidebar-content>
	</n-layout-sider>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useGlobalStore } from '@/store'
import SidebarContent from './SidebarContent.vue'

const globalStore = useGlobalStore()

const { isCollapse } = storeToRefs(globalStore)
</script>

<style lang="scss" scoped>
.n-layout-sider {
	box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
	z-index: 1010;
}
</style>
