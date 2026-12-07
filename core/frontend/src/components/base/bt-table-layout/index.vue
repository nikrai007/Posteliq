<template>
	<div class="bt-table-layout">
		<n-flex
			v-if="slotLeft || slotRight"
			class="bt-table-toolbar"
			:justify="'space-between'"
			:wrap="true">
			<n-flex class="bt-table-toolbar-group" :size="12" :wrap="true">
				<slot name="toolsLeft"></slot>
			</n-flex>
			<n-flex class="bt-table-toolbar-group" :size="12" :wrap="true">
				<slot name="toolsRight"></slot>
			</n-flex>
		</n-flex>
		<div class="bt-table-body">
			<slot name="table"></slot>
		</div>
		<n-flex v-if="slotPage" class="bt-table-page" :wrap="true" :justify="'space-between'">
			<div class="bt-table-page-left">
				<slot name="pageLeft"></slot>
			</div>
			<div class="bt-table-page-right">
				<slot name="pageRight"></slot>
			</div>
		</n-flex>
		<slot name="modal"></slot>
	</div>
</template>

<script lang="ts" setup>
// Check if <slot name="toolsLeft"/> has a value
const slotLeft = !!useSlots().toolsLeft
// Check if <slot name="toolsRight"/> has a value
const slotRight = !!useSlots().toolsRight
// Check if <slot name="pageRight"/> has a value
const slotPage = !!useSlots().pageLeft || !!useSlots().pageRight
</script>

<style lang="scss" scoped>
.bt-table-layout {
	min-width: 0;
}

.bt-table-toolbar {
	align-items: center;
	margin-bottom: 12px;
	gap: 12px;

	:deep(.n-flex) {
		min-width: 0;
	}
}

.bt-table-toolbar-group {
	align-items: center;
	max-width: 100%;
}

.bt-table-body {
	min-width: 0;
}

.bt-table-page {
	align-items: center;
	margin-top: 12px;
	gap: 12px;
}

.bt-table-page-left,
.bt-table-page-right {
	min-width: 0;
}

.bt-table-page-right {
	display: flex;
	justify-content: flex-end;
	max-width: 100%;
	overflow-x: auto;
	-webkit-overflow-scrolling: touch;
}

// Phone: stack toolbars and pagination so nothing is clipped horizontally.
@media (max-width: 640px) {
	.bt-table-toolbar,
	.bt-table-page {
		flex-direction: column;
		align-items: stretch;
	}

	.bt-table-toolbar-group {
		justify-content: flex-start;
	}

	.bt-table-toolbar-group :deep(> *) {
		max-width: 100%;
	}

	.bt-table-page-left,
	.bt-table-page-right {
		width: 100%;
	}

	.bt-table-page-right {
		justify-content: flex-start;
	}
}
</style>
