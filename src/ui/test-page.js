// Opens finished code in a tab of its own, so a person can see that it works before pasting it anywhere.
import { toast } from './kit.jsx';
export function openTest(html) {
  const w = window.open(chrome.runtime.getURL('preview.html')); if (!w) return toast('Chrome blocked the new tab. Allow it and try again.');
  const on = (e) => { if (e.source !== w || !e.data?.ready) return; removeEventListener('message', on); w.postMessage({ html }, '*'); }; addEventListener('message', on); setTimeout(() => removeEventListener('message', on), 20000);
}
