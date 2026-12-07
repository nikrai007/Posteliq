<template>
	<div v-if="allowed" class="help-center">
		<n-button ref="trigger" circle aria-label="Open Help Center" :aria-expanded="open" aria-controls="help-center-panel" @click="open = !open">?</n-button>
		<Teleport to="body">
			<aside v-if="open" id="help-center-panel" aria-label="Administrator Help Center" class="help-panel" @keydown.esc.stop="closePanel">
				<header><strong>Posteliq Help Center</strong><n-button aria-label="Close Help Center" @click="closePanel">Close</n-button></header>
				<p class="intro">Search your question or browse the guides. Keep configuring alongside this panel. Search is local, not an AI chat.</p>
				<label for="help-question">What do you need help with?</label>
				<input id="help-question" ref="searchInput" v-model="query" type="search" placeholder="How do I configure SMTP or DNS?" />
				<p v-if="loading" role="status">Loading guides…</p>
				<div v-else-if="error" role="alert">{{ error }} <n-button @click="loadArticlesAsync">Retry</n-button></div>
				<template v-else>
					<p role="status">{{ results.length }} guides found</p>
					<nav aria-label="Help articles" class="results">
						<button v-for="article in results" :key="article.id" :aria-current="selected?.id === article.id ? 'page' : undefined" @click="selectArticle(article)">{{ article.title }}</button>
					</nav>
					<p v-if="!results.length">No matching guide. Try a feature name such as domain, mailbox, relay, campaign, or settings.</p>
					<template v-if="selected">
						<a :href="selected.url" target="_blank" rel="noopener noreferrer">Open guide in a separate tab ↗</a>
						<iframe :key="selected.id" :src="selected.url" :title="selected.title" sandbox="allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer" />
					</template>
				</template>
			</aside>
		</Teleport>
	</div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import { useUserStore } from '@/store'
import { isHelpAdmin, loadArticles, searchArticles, type HelpArticle } from './provider'
const user = useUserStore()

const allowed = computed(() => Boolean(user.isLogin) && isHelpAdmin(user.login.token))
const open = ref(false)
const query = ref('')
const articles = ref<HelpArticle[]>([])
const selected = ref<HelpArticle>()
const loading = ref(false)
const error = ref('')
const searchInput = ref<HTMLInputElement>()
const trigger = ref<{ focus: () => void }>()
const results = computed(() => searchArticles(articles.value, query.value))

async function loadArticlesAsync() {
	loading.value = true; error.value = ''
	try { articles.value = await loadArticles(); selected.value = articles.value[0] }
	catch (e) { error.value = e instanceof Error ? e.message : 'Could not load guides.' }
	finally { loading.value = false }
}

const selectArticle = (article: HelpArticle) => {
	selected.value = article
}

const closePanel = () => {
	open.value = false
	nextTick(() => trigger.value?.focus())
}

watch(allowed, value => { if (!value) open.value = false })
watch(open, async value => {
	if (value) { if (!articles.value.length) await loadArticlesAsync(); await nextTick(); searchInput.value?.focus() }
	document.documentElement.classList.toggle('posteliq-help-open', value)
})
onBeforeUnmount(() => document.documentElement.classList.remove('posteliq-help-open'))
</script>

<style>
.help-panel { position:fixed; inset:0 0 0 auto; width:440px; max-width:100vw; z-index:1200; box-sizing:border-box; display:flex; flex-direction:column; gap:10px; padding:16px; color:var(--color-text-1,#222); background:var(--color-bg-1,#fff); border-left:1px solid #8885; box-shadow:-4px 0 20px #0002; }
.help-panel header { display:flex; justify-content:space-between; align-items:center; }
.help-panel .intro { font-size:13px; line-height:1.5; margin:0; }
.help-panel input { width:100%; box-sizing:border-box; padding:12px; font:inherit; color:inherit; background:transparent; border:1px solid #888; border-radius:6px; }
.help-panel p { margin:0; }
.help-panel .results { max-height:150px; overflow:auto; flex-shrink:0; }
.help-panel .results button { display:block; width:100%; min-height:44px; padding:8px; text-align:left; border:0; background:transparent; color:inherit; cursor:pointer; }
.help-panel .results button[aria-current] { background:#8882; font-weight:bold; }
.help-panel iframe { flex:1; min-height:180px; width:100%; border:1px solid #8884; background:white; }
@media(min-width:1100px) { html.posteliq-help-open #root { width:calc(100% - 440px); } }
@media(max-width:600px) { .help-panel { top:38%; width:100%; padding:12px; padding-bottom:max(12px, env(safe-area-inset-bottom)); overflow:auto; } .help-panel input { font-size:16px; } .help-panel .intro { display:none; } .help-panel .results { max-height:88px; } }
</style>
