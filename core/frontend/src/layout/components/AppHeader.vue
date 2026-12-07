<template>
	<n-layout-header ref="headerRef" class="app-header" :style="{ top: `${top}px` }">
		<div class="header-left">
			<n-button
				v-if="isMobileNav"
				class="icon-btn"
				:bordered="false"
				:aria-label="t('layout.header.openMenu')"
				aria-controls="mobile-navigation"
				:aria-expanded="isMobileNavOpen ? 'true' : 'false'"
				@click="handleToggleMobileNav">
				<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path
						fill="currentColor"
						d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
				</svg>
			</n-button>
			<span v-if="isMobileNav" class="mobile-brand"><img src="/favicon.svg" alt="" />Posteliq</span>
			<n-button v-else class="icon-btn" :bordered="false" @click="handleCollapse">
				<i class="icon" :class="isCollapse ? 'i-mdi-menu-close' : 'i-mdi-menu-open'"></i>
			</n-button>
			<n-button
				v-if="!isMobileNav"
				type="primary"
				text
				class="text-14px header-submit"
				@click="handleGoIssues">
				{{ t('layout.header.submit') }}
				<i class="i-mdi:arrow-right ml-1px"></i>
			</n-button>
		</div>

		<div class="header-right">
			<n-button v-if="!isMobileNav" class="icon-btn" :bordered="false" aria-label="Switch theme" @click="handleSetTheme">
				<i class="icon" :class="theme === 'light' ? 'i-ri-sun-line' : 'i-ri-moon-line'"></i>
			</n-button>
			<n-dropdown trigger="click"
				v-if="!isMobileNav && langOptions.length > 0"
				size="large"
				:options="langOptions"
				@select="handleLangAction">
				<n-button class="icon-btn" :bordered="false" aria-label="Language">
					<i class="icon i-mdi-language text-20px"></i>
				</n-button>
			</n-dropdown>
			<InstanceSwitcher />
			<n-dropdown trigger="click" v-if="!isMobileNav" size="large" :options="userOptions" @select="handleUserAction">
				<n-button class="icon-btn" :bordered="false" aria-label="Account">
					<i class="icon i-mdi-user-outline"></i>
				</n-button>
			</n-dropdown>
			<n-button
				v-if="!isMobileNav"
				type="primary"
				text
				class="text-14px"
				@click="handleGoVersion">
				{{ version }}
			</n-button>
			<n-dropdown trigger="click" v-else size="large" :options="moreOptions" @select="handleMoreAction">
				<n-button class="icon-btn" :bordered="false" :aria-label="t('layout.header.more')">
					<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
						<path
							fill="currentColor"
							d="M12 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
					</svg>
				</n-button>
			</n-dropdown>
			<HelpCenter />
		</div>
	</n-layout-header>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { DropdownOption } from 'naive-ui'
import { useUserStore, useGlobalStore, useThemeStore } from '@/store'
import { useResponsive } from '@/hooks/useResponsive'
import InstanceSwitcher from './InstanceSwitcher.vue'
import HelpCenter from '@/features/help/HelpCenter.vue'
import { getVersionInfo } from '@/api/modules/settings'
import { isObject } from '@/utils'

defineProps({
	top: {
		type: Number,
		default: 0,
	},
})

const { t } = useI18n()

const version = ref('--')

const userStore = useUserStore()

const globalStore = useGlobalStore()
const { isCollapse, isMobileNavOpen, langList } = storeToRefs(globalStore)

const { isMobileNav } = useResponsive()

const themeStore = useThemeStore()
const { theme } = storeToRefs(themeStore)

const handleCollapse = () => {
	globalStore.setCollapse()
}

const handleToggleMobileNav = () => {
	globalStore.toggleMobileNav()
}

const handleGoIssues = () => {
	window.open('https://github.com/nikrai007/Posteliq/issues')
}

const langOptions = ref<DropdownOption[]>([])

const userOptions = ref<DropdownOption[]>([
	{
		label: t('layout.menu.logout'),
		key: 'logout',
	},
])

// On phones the version badge and submit link move into an overflow menu so
// every control stays reachable without wrapping the header.
const moreOptions = computed<DropdownOption[]>(() => [
	{ label: theme.value === 'dark' ? 'Light mode' : 'Dark mode', key: 'theme' },
	{ label: 'Language', key: 'language', children: langOptions.value.map(item => ({ ...item, key: `lang:${item.key}` })) },
	...userOptions.value,
	{
		label: `${t('layout.header.submit')} (${version.value})`,
		key: 'issues',
	},
])

const handleMoreAction = (key: string) => {
	if (key === 'issues') handleGoIssues()
	else if (key === 'theme') handleSetTheme()
	else if (key.startsWith('lang:')) handleLangAction(key.slice(5))
	else handleUserAction(key)
}

const handleSetTheme = () => {
	themeStore.setTheme(theme.value === 'dark' ? 'light' : 'dark')
}

const handleLangAction = async (key: string) => {
	await globalStore.setLang(key)
	window.location.reload()
}

const handleUserAction = (key: string) => {
	switch (key) {
		case 'logout':
			userStore.logout()
			break
	}
}

const handleGoVersion = () => {
	window.open('https://github.com/nikrai007/Posteliq/releases')
}

const getLangOptions = async () => {
	langOptions.value = langList.value.map(item => {
		return {
			label: item.cn,
			key: item.name,
		}
	})
}

const getVersion = async () => {
	const res = await getVersionInfo()
	if (isObject<{ version: string }>(res)) {
		version.value = `v${res.version}`
	}
}

onMounted(() => {
	getVersion()
	getLangOptions()
})
</script>

<style lang="scss" scoped>
.app-header {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	display: flex;
	justify-content: space-between;
	align-items: center;
	height: 48px;
	padding: 0 20px 0 12px;
	box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
	z-index: 1000;
}

.header-left,
.header-right {
	display: flex;
	align-items: center;
	gap: 8px;
	min-width: 0;
}

.header-right {
	justify-content: flex-end;
}

.mobile-brand { display:flex; align-items:center; gap:6px; font-size:17px; font-weight:700; letter-spacing:-.4px; }
.mobile-brand img { width:22px; height:26px; }

.header-item {
	color: var(--color-text-4);
	font-size: 14px;
	text-align: center;
	font-weight: 600;
}

.icon-btn {
	--n-width: 42px;
	--n-height: 48px;
	--n-padding: 0;
	--n-font-size: 22px;
	--n-text-color: var(--color-text-4);
	--n-ripple-color: none;
}

.ui-icon {
	display: inline-block;
	width: 22px;
	height: 22px;
	color: var(--color-text-4);
	flex: none;
}

@media (max-width: 1024px) {
	.app-header {
		padding: 0 8px;
	}

	.header-left,
	.header-right {
		gap: 0;
	}

	.icon-btn {
		--n-width: 44px;
		--n-height: 44px;
	}
}
</style>
