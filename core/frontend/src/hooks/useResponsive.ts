import { useMediaQuery } from '@vueuse/core'

/**
 * Single source of truth for the app's responsive breakpoints.
 * `lg` and below is where the sidebar becomes an off-canvas drawer.
 */
export const MOBILE_NAV_QUERY = '(max-width: 1024px)'
export const PHONE_QUERY = '(max-width: 640px)'
export const TABLET_QUERY = '(max-width: 768px)'

export const useResponsive = () => {
	const isMobileNav = useMediaQuery(MOBILE_NAV_QUERY)
	const isPhone = useMediaQuery(PHONE_QUERY)
	const isTablet = useMediaQuery(TABLET_QUERY)

	return {
		isMobileNav,
		isPhone,
		isTablet,
	}
}
