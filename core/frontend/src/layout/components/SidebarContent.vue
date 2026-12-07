<template>
	<div class="sidebar-content" :class="{ 'is-drawer': isDrawer }">
		<div class="app-logo" :class="{ collapse: collapsed }">
			<RouterLink to="/" class="app-logo-link" :aria-label="'Posteliq'" @click="emitNavigate">
				<img class="icon" src="/posteliq-animated-mail.svg" alt="" aria-hidden="true" />
				<span v-show="!collapsed" class="app-name">Posteliq</span>
			</RouterLink>
		</div>

		<div class="nav-section">
			<n-menu
				:value="activeMenuKey"
				:collapsed="collapsed"
				:collapsed-width="64"
				:options="menuOptions"
				:root-indent="24"
				@update:value="handleUpdateMenu">
			</n-menu>
		</div>

		<div class="footer-section">
			<n-menu
				value=""
				:collapsed="collapsed"
				:collapsed-width="64"
				:options="logoutOptions"
				:root-indent="24"
				@update:value="handleUpdateMenu">
			</n-menu>
		</div>
	</div>
</template>

<script lang="tsx" setup>
import { VNodeChild } from 'vue'
import { MenuOption } from 'naive-ui'
import { RouterLink } from 'vue-router'
import { useMenuStore, useUserStore } from '@/store'
import { menuList } from '@/router/router'

const props = defineProps({
	collapsed: {
		type: Boolean,
		default: false,
	},
	/**
	 * Drawer mode always shows labels, and closes navigation after a
	 * route is selected so the page isn't left hidden behind the overlay.
	 */
	isDrawer: {
		type: Boolean,
		default: false,
	},
})

const emit = defineEmits<{
	navigate: []
}>()

const { t } = useI18n()

const route = useRoute()

const menuStore = useMenuStore()
const userStore = useUserStore()

const activeMenuKey = computed(() => {
	return String(route.meta?.key || '')
})

const routerMenus = computed(() => {
	return menuStore.menuList.filter(item => item.meta && !item.meta.hidden)
})

const menuOptions = computed(() => {
	return routerMenus.value.map(item => {
		const name = String(item.children?.[0]?.name || '')
		const key = String(item.meta?.key || '')
		const titleKey = String(item.meta?.titleKey || '')
		const title = titleKey ? t(titleKey) : String(item.meta?.title || '')
		return {
			key,
			label: () => renderLabel(name, title),
			icon: () => renderIcon(key),
		}
	})
})

const logoutOptions = ref<MenuOption[]>([
	{
		key: 'logout',
		label: () => <span class="ml-10px">{t('layout.menu.logout')}</span>,
		icon: () => renderIcon('logout'),
	},
])

const emitNavigate = () => {
	if (props.isDrawer) emit('navigate')
}

const renderLabel = (name: string, title: string) => {
	return (
		<RouterLink class="flex items-center" to={{ name }} onClick={emitNavigate}>
			<span>{title}</span>
		</RouterLink>
	)
}

const iconMap: Record<string, VNodeChild> = {
	overview: <i class="i-mdi-web"></i>,
	market: <i class="i-mdi-email-fast-outline"></i>,
	api: <i class="i-mdi-chart-line"></i>,
	contacts: <i class="i-mdi-user-multiple-outline"></i>,
	sequences: <i class="i-mdi-email-sync-outline"></i>,
	leads: <i class="i-mdi-account-search-outline"></i>,
	enrichment: <i class="i-mdi-database-search-outline"></i>,
	domain: <i class="i-mdi-web"></i>,
	mailbox: <i class="i-custom:mailbox"></i>,
	smtp: <i class="i-custom:smtp"></i>,
	settings: <i class="i-mdi-settings-outline"></i>,
	template: <i class="i-mdi-settings-outline"></i>,
	logs: <i class="i-icon-park-outline:log"></i>,
	'video-outreach': <i class="i-mdi-video-outline"></i>,
	logout: <i class="i-mdi-logout"></i>,
}

const renderIcon = (key: string) => {
	return iconMap[key]
}

const handleUpdateMenu = (key: string) => {
	if (key === 'logout') {
		userStore.logout()
	}
	if (key === 'webmail') {
		const target = routerMenus.value.find(item => item.meta?.key === 'webmail')
		if (target) {
			const href = String(target.meta?.href)
			window.open(href)
		}
	}
}

onMounted(() => {
	menuStore.setMenuList(menuList)
})
</script>

<style lang="scss" scoped>
.sidebar-content {
	display: flex;
	flex-direction: column;
	height: 100%;
	overflow: hidden;
}

.app-logo {
	display: flex;
	padding: 16px 24px;
	border-bottom: 1px solid var(--color-border-1);
	transition: padding 200ms cubic-bezier(0.23, 1, 0.32, 1);

	&.collapse {
		justify-content: center;
		padding: 16px 0;
	}

	.app-logo-link {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.icon {
		width: 36px;
		height: 43px;
	}

	.app-name {
		font-size: 19px;
		font-weight: bold;
		color: var(--color-text-5);
	}
}

.sidebar-content.is-drawer .app-logo {
	padding: 16px 20px;
}

.nav-section {
	flex: 1;
	overflow: auto;
	-webkit-overflow-scrolling: touch;
}

.footer-section {
	border-top: 1px solid var(--color-border-1);
	transition: all 0.3s ease;
	padding-bottom: env(safe-area-inset-bottom);
}

.n-menu {
	--n-item-height: 48px;
	--n-font-size: 14px;
	padding: 16px 0;

	:deep(.n-menu-item) {
		margin-top: 0;
		margin-bottom: 8px;

		&:last-of-type {
			margin-bottom: 0;
		}

		.n-menu-item-content {
			padding-right: 24px;
			line-height: 24px;
		}
	}
}
</style>
