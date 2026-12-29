// Which tool a prompt is written for. The choice is kept, because people build in one place.
import { useState } from 'preact/hooks';
import { PROMPT_FOR, aimAt } from '../shared/promptfor.js';
const KEY = 'prompt-for', read = () => { try { return localStorage.getItem(KEY) || 'any'; } catch { return 'any'; } };
export function usePromptFor(text) {
  const [place, set] = useState(read), choose = (p) => { set(p); try { localStorage.setItem(KEY, p); } catch { /* private mode */ } };
  return [aimAt(text, place), <div class="aim"><p class="sub" id="aim">Where will you build it?</p><div class="chips" role="group" aria-labelledby="aim">{PROMPT_FOR.map(([id, label]) => <button key={id} type="button" aria-pressed={place === id} onClick={() => choose(id)}>{label}</button>)}</div></div>, place];
}
