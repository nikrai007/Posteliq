<template>
	<n-input
		ref="inputRef"
		v-model:value="search"
		v-bind="$attrs"
		class="bt-search"
		:style="searchStyle"
		@keyup.enter="onSearch">
		<template v-if="prefix" #prefix>
			<div class="flex items-center cursor-pointer" @click="onSearch">
				<i class="i-mdi-search text-16px"></i>
			</div>
		</template>
		<template v-if="!prefix" #suffix>
			<div class="flex items-center cursor-pointer" @click="onSearch">
				<i class="i-mdi-search text-16px"></i>
			</div>
		</template>
	</n-input>
</template>

<script lang="ts" setup>
import { InputInst } from 'naive-ui'

interface Props {
	width?: number | string
	prefix?: boolean
	/** When true the input fills the available width on phones only. */
	responsive?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	width: 240,
	prefix: false,
	responsive: true,
})

const inputRef = ref<InputInst | null>(null)

const emit = defineEmits<{
	search: [val: string]
}>()

const search = defineModel<string>('value', {
	default: '',
})

const searchStyle = computed(() => ({
	width: `${props.width}px`,
	maxWidth: props.responsive ? '100%' : undefined,
}))

const onSearch = () => {
	emit('search', search.value)
}

defineExpose({
	focus: () => {
		inputRef.value?.focus()
	},
})
</script>

<style lang="scss" scoped>
@media (max-width: 640px) {
	.bt-search {
		width: 100% !important;
	}
}
</style>
