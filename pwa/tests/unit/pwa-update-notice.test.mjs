// @vitest-environment jsdom
import { test, expect, vi } from 'vitest';
import { createApp, nextTick } from 'vue';
import Framework7 from 'framework7/lite-bundle';
import Framework7Vue from 'framework7-vue';
vi.mock('../../src/pwa/index.js', async () => {
  const { reactive } = await import('vue');
  const state = reactive({ needRefresh: false, updateDismissed: false, busy: false, message: '' });
  return { pwaState: state, pwa: { applyUpdate: vi.fn(), dismissUpdate: vi.fn(() => { state.updateDismissed = true; }) } };
});
import Notice from '../../src/components/PwaUpdateNotice.vue';
import { pwa, pwaState } from '../../src/pwa/index.js';

test('global notice has direct update and Later actions without a modal, timeout or automatic activation', async () => {
  Framework7.use(Framework7Vue);
  const target = document.createElement('div'); document.body.append(target);
  const app = createApp(Notice); app.mount(target);
  expect(target.querySelector('[role="region"]')).toBeNull();
  Object.assign(pwaState, { needRefresh: true, updateDismissed: false, busy: false, message: '' });
  await nextTick();
  expect(target.querySelector('[role="status"]').textContent).toContain('Nova versão disponível');
  const buttons = () => [...target.querySelectorAll('button')];
  expect(buttons().map(button => button.textContent)).toEqual(['Atualizar agora', 'Depois']);
  expect(pwa.applyUpdate).not.toHaveBeenCalled();
  buttons()[1].click(); await nextTick();
  expect(target.querySelector('[role="region"]')).toBeNull();
  expect(pwaState.needRefresh).toBe(true);
  pwaState.updateDismissed = false; await nextTick();
  buttons()[0].click(); expect(pwa.applyUpdate).toHaveBeenCalledTimes(1);
  pwaState.busy = true; pwaState.message = 'Atualização solicitada.'; await nextTick();
  expect(target.querySelector('[role="region"]').getAttribute('aria-busy')).toBe('true');
  for (const button of buttons()) {
    expect(button.getAttribute('aria-disabled')).toBe('true'); expect(button.tabIndex).toBe(-1);
  }
  expect(target.querySelector('[role="status"]').textContent).toContain('Atualização solicitada.');
  app.unmount(); target.remove();
});
