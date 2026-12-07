<template>
	<n-modal
		v-model:show="show"
		preset="dialog"
		:z-index="zIndex"
		:draggable="draggable"
		:auto-focus="false"
		:show-icon="false"
		:mask-closable="false"
		:internal-appear="true"
		:internal-dialog="true"
		:transform-origin="transformOrigin"
		:style="modalStyle"
		@after-leave="onAfterLeave">
		<template #header>{{ title }}</template>
		<div :style="{ maxHeight: maxScrollHeight, overflow: 'auto' }">
			<slot></slot>
		</div>
		<template v-if="footer" #action>
			<div class="modal-actions">
				<div class="modal-actions-left">
					<slot name="footer-left"></slot>
				</div>
				<div class="modal-actions-right">
					<n-button secondary @click="onCancel">
						{{ $t('common.actions.cancel') }}
					</n-button>
					<n-button :type="confirmType" @click="onConfirm">
						{{ confirmText || $t('common.actions.confirm') }}
					</n-button>
				</div>
			</div>
		</template>
	</n-modal>
</template>

<script lang="ts" setup>
import { useWindowSize } from '@vueuse/core'
import { formatLength } from 'naive-ui/es/_utils'
import { Type } from 'naive-ui/es/button/src/interface'
import { useResponsive } from '@/hooks/useResponsive'

const props = defineProps({
	zIndex: Number,
	onAfterLeave: Function as PropType<() => void>,
	title: {
		type: String,
		default: '',
	},
	width: {
		type: [String, Number],
		default: 'auto',
	},
	minHeight: {
		type: [Number, String],
		default: 'auto',
	},
	footer: {
		type: Boolean,
		default: true,
	},
	transformOrigin: {
		type: String as PropType<'mouse' | 'center'>,
		default: 'center',
	},
	confirmText: {
		type: String,
		default: '',
	},
	confirmType: {
		type: String as PropType<Type>,
		default: 'primary',
	},
	onCancel: {
		type: Function as PropType<() => unknown>,
		default: () => true,
	},
	onConfirm: {
		type: Function as PropType<() => void | boolean | Promise<unknown>>,
		default: () => true,
	},
})

const show = defineModel<boolean>('show')

const { isMobileNav, isPhone } = useResponsive()

// Dragging a dialog on a touch device fights with scrolling, so it is only
// enabled on pointer devices with room to move the window.
const draggable = computed(() => !isMobileNav.value)

// Dialogs keep their designed width on desktop, then shrink to the viewport.
const modalStyle = computed(() => {
	const width = formatLength(props.width)
	if (width === 'auto' || !isMobileNav.value) {
		return { width }
	}
	return {
		width: '100%',
		maxWidth: `calc(100vw - ${isPhone.value ? 24 : 48}px)`,
	}
})

// Window height
const { height } = useWindowSize()

// Maximum scroll height
const maxScrollHeight = computed(() => {
	if (height.value) return `${height.value - 32}px`
	return 'auto'
})

const closeModal = () => {
	show.value = false
}

const onCancel = () => {
	const result = props.onCancel()
	if (result === false) return
	closeModal()
}

const onConfirm = () => {
	void Promise.resolve(props.onConfirm()).then(value => {
		if (value === false) return
		closeModal()
	})
}

const onAfterLeave = () => {
	props.onAfterLeave?.()
}
</script>

<style lang="scss" scoped>
.modal-actions {
	display: flex;
	flex: 1;
	justify-content: space-between;
	gap: 12px;
	min-width: 0;
}

.modal-actions-left {
	min-width: 0;
}

.modal-actions-right {
	display: flex;
	flex-shrink: 0;
	gap: 12px;
}

@media (max-width: 640px) {
	.modal-actions {
		align-items: stretch;
		flex-direction: column-reverse;
	}

	.modal-actions-left,
	.modal-actions-right {
		width: 100%;
	}

	.modal-actions-right {
		gap: 8px;

		:deep(.n-button) {
			flex: 1;
		}
	}
}
</style>
