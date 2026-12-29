// Opens the test page: the original on one side, the code on the other, both running.
import { toast } from './kit.jsx';
// Chrome gives a tab made with window.open no extension API until it is reloaded, so the tab is made here and the two talk over a channel.
export function openTest(make) {
  const id = crypto.randomUUID(), line = new BroadcastChannel(`test-${id}`), test = Promise.resolve().then(make).catch((e) => ({ error: e.message }));
  line.onmessage = async (e) => { if (e.data?.testReady) line.postMessage({ test: await test }); }; // stays, so the test page can be reloaded
  chrome.tabs.create({ url: `test.html#${id}` }).catch((e) => toast(e.message));
}
/** A finished page in a tab of its own, with nothing around it. */
export function openPage(html, files) {
  const w = window.open(chrome.runtime.getURL('preview.html')); if (!w) return toast('Chrome blocked the new tab. Allow it and try again.');
  const on = (e) => { if (e.source !== w || !e.data?.ready) return; removeEventListener('message', on); w.postMessage({ html, files }, '*'); }; addEventListener('message', on); setTimeout(() => removeEventListener('message', on), 20000);
}
