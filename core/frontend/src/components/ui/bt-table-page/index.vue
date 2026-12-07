<template>
	<n-pagination
		v-bind="$attrs"
		v-model:page="page"
		v-model:page-size="pageSize"
		:show-size-picker="showSizePicker"
		:show-quick-jumper="showQuickJumper"
		:page-sizes="pageSizes"
		:page-slot="pageSlot"
		:display-order="displayOrder"
		@update:page="updatePage"
		@update:page-size="updatePageSize">
		<template v-if="showTotal" #suffix="{ itemCount }">
			<span class="bt-table-page-total"> Total {{ itemCount }} </span>
		</template>
	</n-pagination>
</template>

<script lang="ts" setup>
import { useResponsive } from '@/hooks/useResponsive'
import { getNumber, getLocalStorage, setLocalStorage } from '@/utils'

interface Props {
	storeKey?: string
	pageSizes?: number[]
	showTotal?: boolean
	showSizePicker?: boolean
	showQuickJumper?: boolean
	// eslint-disable-next-line no-unused-vars
	onUpdatePage?: (page: number) => void
}

const props = withDefaults(defineProps<Props>(), {
	storeKey: '',
	pageSizes: () => [10, 20, 50, 100],
	showTotal: true,
	showSizePicker: true,
	showQuickJumper: true,
})

const emit = defineEmits<{
	refresh: []
}>()

const { isPhone } = useResponsive()

// Phones show fewer page buttons so the control stays on one line, and drop
// the size picker/quick jumper that can't be tapped comfortably.
const pageSlot = computed(() => (isPhone.value ? 5 : 9))
const displayOrder = computed(() => {
	if (isPhone.value) return ['pages']
	return ['pages', 'size-picker', 'quick-jumper']
})

const key = computed(() => {
	const { storeKey } = props
	return storeKey ? `${storeKey}-page` : ''
})

const page = defineModel<number>('page')

const pageSize = defineModel<number>('pageSize')

const updatePage = (val: number) => {
	props.onUpdatePage?.(val)
	emit('refresh')
}

// Switch page size
const updatePageSize = (size: number) => {
	page.value = 1
	props.onUpdatePage?.(1)
	setPageSize(size)
	emit('refresh')
}

const setPageSize = (size: number) => {
	if (key.value) {
		setLocalStorage(key.value, String(size))
	}
}

const initPageSize = () => {
	if (key.value) {
		const size = getLocalStorage(key.value)
		if (size) {
			pageSize.value = getNumber(size)
		}
	}
}

initPageSize()
</script>

<style lang="scss" scoped>
.bt-table-page-total {
	margin-left: 8px;
	font-size: 14px;
	white-space: nowrap;
}

@media (max-width: 640px) {
	.bt-table-page-total {
		display: none;
	}

	:deep(.n-pagination) {
		--n-item-font-size: 13px;
		justify-content: flex-start;
	}
}
</style>
