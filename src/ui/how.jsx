// How it works: what each tool is for, in one sentence each.
import { Button, Icon } from './kit.jsx';
const TOOLS = [
  ['globe', 'Website scan', 'Opens by itself on every page. It reads the colours, type, spacing, motion and sections of the whole page.', 'Style, Motion and Parts tabs'],
  ['select', 'Select element', 'Click any part of the website. Its motion plays in the panel, split into start, middle and end, with the code and the prompt below. Switch to Container or Section to take more at once.', 'Black button at the top'],
  ['film', 'Film a scene', '3D scenes, canvas drawings and scroll effects are filmed from the page. Click the Whatsit icon in the toolbar once on that page to allow smooth video.', 'In any selected part'],
  ['copy', 'Build a page like this', 'One prompt for the whole page with every section and its motion, or all sections copied into one working page.', 'Top of the Style tab'],
  ['spot', 'Focus point', 'Click one exact spot to read the colour of that pixel and every layer under it. It does not select a component.', 'Under the black button'],
  ['record', 'Record motion', 'Capture how a selected component changes when you interact with it. You choose the element, press Start, use it, then press Stop.', 'Under the black button'],
  ['repeat', 'Test the code', 'The original and the code run side by side, with a score. Paste the HTML an AI tool gave you to test that too.', 'Press Open and test it, or Test the answer'],
  ['motion', 'Motion inspector', 'Every motion on the page by name. Open one to watch it, copy its code, run it beside the original and see similar work.', 'Press any row in the Motion tab'],
  ['palette', 'Design tokens', 'Colours, type, spacing, corners and shadows as files for CSS, SCSS, Tailwind, JSON, Figma, Framer and Webflow.', 'Style tab, Take the whole style'],
  ['bookmark', 'Save to library', 'Keeps the picture, code and link in this browser. Put things in folders, add notes and find them again later.', 'Save at the bottom of any result'],
  ['download', 'Download and export', 'Every format has Copy and Download. A design pack puts tokens, components, animations and pictures in one zip.', 'Next to every code box'],
];
export function How({ onClose }) {
  return <div class="how"><header><h1>How Whatsit works</h1><p>Open a website, then use one of these. Nothing leaves your browser.</p></header><ul>{TOOLS.map(([icon, name, text, where]) => <li key={name}><Icon name={icon} size={18} /><div><h2>{name}</h2><p>{text}</p><small>Find it here: {where}</small></div></li>)}</ul>{onClose && <Button primary onClick={onClose}>Got it</Button>}</div>;
}
