import { describe, it, expect, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import HelpCenter from './HelpCenter.vue'

vi.mock('@/store', () => ({ useUserStore: () => ({
  isLogin: true,
  login: { token: `x.${btoa(JSON.stringify({ roles: ['admin'], exp: Date.now() / 1000 + 600 }))}.x` },
}) }))
vi.mock('./provider', async importOriginal => ({
  ...await importOriginal<typeof import('./provider')>(),
  loadArticles: async () => [{ id: 'start', title: 'Admin setup', text: 'DNS setup', url: 'about:blank' }],
}))

describe('Admin help panel', () => {
  it('toggles from the same button and stays open through outside clicks and navigation', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes: [
      { path: '/a', component: { template: '<div>A</div>' } },
      { path: '/b', component: { template: '<div>B</div>' } },
    ] })
    await router.push('/a')
    const host = document.createElement('div')
    document.body.append(host)
    const wrapper = mount(HelpCenter, { attachTo: host, global: {
      plugins: [router], stubs: { NButton: { template: '<button><slot /></button>', methods: { focus: vi.fn() } } },
    } })
    try {
      const toggle = wrapper.get('[aria-controls="help-center-panel"]')
      await toggle.trigger('click')
      await flushPromises()
      expect(document.querySelector('#help-center-panel')).not.toBeNull()
      document.body.click()
      await router.push('/b')
      await flushPromises()
      expect(document.querySelector('#help-center-panel')).not.toBeNull()
      await toggle.trigger('click')
      expect(document.querySelector('#help-center-panel')).toBeNull()
      await toggle.trigger('click')
      await flushPromises()
      ;(document.querySelector('[aria-label="Close Help Center"]') as HTMLButtonElement).click()
      await flushPromises()
      expect(document.querySelector('#help-center-panel')).toBeNull()
    } finally {
      wrapper.unmount()
      host.remove()
    }
  })
})
