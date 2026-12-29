// Opens the panel, fetches stylesheets and pictures the page may not read itself, and answers for the page's own world.
import { probe } from './page/probe.js';

// Opening the panel by hand, instead of letting Chrome do it, is what allows the panel to film this tab afterwards.
chrome.sidePanel?.setPanelBehavior({ openPanelOnActionClick: false }).catch((e) => console.warn(e));
chrome.action.onClicked.addListener((tab) => { if (tab?.id) chrome.sidePanel.open({ tabId: tab.id }).catch(() => {}); chrome.storage.session.set({ mayFilm: { tab: tab?.id, at: Date.now() } }); });

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({ id: 'name-this', title: 'What is this called?', contexts: ['all'], documentUrlPatterns: ['http://*/*', 'https://*/*', 'file:///*'] });
});
const start = async (tab) => {
  if (!tab?.id) return;
  chrome.sidePanel.open({ tabId: tab.id }).catch(() => {}); // must run first: it needs the user's click
  await chrome.storage.session.set({ wantPick: { tab: tab.id, at: Date.now() } });
};
chrome.contextMenus.onClicked.addListener((info, tab) => { if (info.menuItemId === 'name-this') start(tab); });
chrome.commands.onCommand.addListener((command, tab) => { if (command === 'point') start(tab); });

const limits = { text: 6e6, data: 8e6 };
const web = (url) => /^https?:\/\//.test(url);
async function text(url) { if (!web(url)) return ''; const r = await fetch(url, { credentials: 'omit' }); if (!r.ok) return ''; const t = await r.text(); return t.length > limits.text ? '' : t; }
async function data(url) {
  if (!web(url)) return ''; const r = await fetch(url, { credentials: 'omit' }); if (!r.ok) return ''; const b = await r.blob(); if (b.size > limits.data || !/^image\//.test(b.type)) return '';
  const bytes = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return `data:${b.type};base64,${btoa(s)}`;
}

chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (m.to !== 'background') return;
  (async () => {
    try {
      if (m.type === 'fetch-text') return reply({ text: await text(m.url) });
      if (m.type === 'fetch-data') return reply({ data: await data(m.url) });
      if (m.type === 'probe' && sender.tab) { const [r] = await chrome.scripting.executeScript({ target: { tabId: sender.tab.id }, world: 'MAIN', func: probe }); return reply({ result: r?.result }); }
      reply({});
    } catch (e) { reply({ error: e.message }); }
  })();
  return true;
});
