export interface HelpArticle { id: string; title: string; text: string; url: string }

// Public documentation only. This controls UI visibility, not server authorization.
export function isHelpAdmin(token: string): boolean {
	try {
		const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
		const claims = JSON.parse(atob(payload))
		return Array.isArray(claims.roles) && claims.roles.includes('admin') && claims.exp * 1000 > Date.now()
	} catch { return false }
}

export async function loadArticles(): Promise<HelpArticle[]> {
	const response = await fetch('/help-center/index.json')
	if (!response.ok) throw new Error('Help guides could not be loaded. Please retry.')
	return response.json()
}

// Replace this retrieval boundary with a server-backed semantic provider later.
// No questions, credentials, or application data leave this browser today.
export function searchArticles(articles: HelpArticle[], query: string): HelpArticle[] {
	const words = query.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.filter(w => !['how', 'do', 'i', 'the', 'a', 'to', 'is', 'what', 'can', 'my'].includes(w)) || []
	if (!words.length) return articles
	return articles.map(article => ({ article, score: words.reduce((score, word) => score + (article.title.toLowerCase().includes(word) ? 8 : 0) + (article.text.toLowerCase().includes(word) ? 1 : 0), 0) }))
		.filter(item => item.score > 0).sort((a, b) => b.score - a.score).map(item => item.article)
}
