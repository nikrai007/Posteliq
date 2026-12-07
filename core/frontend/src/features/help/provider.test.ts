import { describe, it, expect } from 'vitest'
import { isHelpAdmin, searchArticles } from './provider'
const token = (roles: unknown, exp = Date.now() / 1000 + 60) => `x.${btoa(JSON.stringify({ roles, exp }))}.x`
describe('Help visibility and retrieval', () => {
	it('only shows for an unexpired admin claim', () => {
		expect(isHelpAdmin(token(['admin']))).toBe(true)
		for (const value of ['', 'broken', token(['user']), token('admin'), token(['admin'], 1)]) expect(isHelpAdmin(value)).toBe(false)
	})
	it('ranks title matches, handles questions and no results', () => {
		const articles = [{ id: 'a', title: 'Domains', text: 'Set SMTP relay', url: '/help-center/a.html' }, { id: 'b', title: 'SMTP', text: 'Relay setup', url: '/help-center/b.html' }]
		expect(searchArticles(articles, 'How do I configure SMTP?')[0].id).toBe('b')
		expect(searchArticles(articles, '')).toHaveLength(2)
		expect(searchArticles(articles, 'nonexistent')).toHaveLength(0)
	})
})
