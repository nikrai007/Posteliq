<template>
	<n-card class="metric-card" :bordered="false">
		<div class="title">{{ title }}</div>
		<div class="value" :style="{ color: textColor }">{{ value }}{{ unit }}</div>
	</n-card>
</template>

<script setup lang="ts">
defineProps({
	title: {
		type: String,
		default: '',
	},
	value: {
		type: Number,
		default: 0,
	},
	unit: {
		type: String,
		default: '',
	},
	textColor: {
		type: String,
	},
})
</script>

<style lang="scss" scoped>
.metric-card {
	--n-padding-top: 24px;
	--n-padding-bottom: 24px;
	--n-text-color: var(--color-card-text-1);
	min-width: 0;
}

.title {
	margin-bottom: 15px;
	font-size: 18px;
	font-weight: 400;
	overflow-wrap: anywhere;
}

.value {
	font-size: 20px;
	overflow-wrap: anywhere;
}

@media (max-width: 640px) {
	.metric-card {
		--n-padding-top: 16px;
		--n-padding-bottom: 16px;
	}

	.title {
		margin-bottom: 8px;
		font-size: 13px;
	}

	.value {
		font-size: 26px;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		line-height: 1.2;
	}
}
</style>
