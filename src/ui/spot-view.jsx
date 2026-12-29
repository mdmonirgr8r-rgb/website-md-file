// Focus point: one exact spot. The colour of that pixel and every layer stacked under it.
import { CopyButton, Icon, Note, Swatch, Tray } from './kit.jsx';
import { colourName, hex, hslText, parseColour, rgbText } from '../shared/colour.js';
export function SpotView({ item, open }) {
  const d = item.data, c = d.pixel, ways = c ? [['HEX', hex(c)], ['RGB', rgbText(c)], ['HSL', hslText(c)]] : [];
  return <div class="detail">
    <header class="tag"><span class="hole" aria-hidden="true" /><p class="tag-sure">Focus point</p><h1>{c ? colourName(c) : 'This spot'}</h1><p class="tag-says">One exact spot: the colour of that pixel and every layer under it. To take a whole component, use Select element.</p></header>
    {c && <Tray title="Colour of this pixel"><div class="spot-top">{d.zoom && <img class="zoom" src={d.zoom} alt="The pixels around the spot, enlarged" />}<div class="spot-codes">{ways.map(([k, v]) => <div key={k}><span>{k}</span><code>{v}</code><CopyButton small text={v}>Copy</CopyButton></div>)}</div></div></Tray>}
    <Tray title="Layers under this spot, top first" aside={<span class="count">{d.layers.length}</span>} flush><ul class="rows">{d.layers.map((l, i) => <li key={l.ref}><button type="button" class="row" onClick={() => open(l)}><span class="layer-n">{i + 1}</span><span class="row-text"><b>{l.name}{l.text ? ` “${l.text.slice(0, 24)}”` : ''}</b><small>{l.w} × {l.h}px{l.empty ? ', invisible layer' : l.paint ? `, ${l.paint.toLowerCase()}` : l.bg ? `, ${hex(parseColour(l.bg))}` : ', see-through'}{l.z ? `, z-index ${l.z}` : ''}</small></span>{l.bg && <Swatch colour={l.bg} size={16} />}<Icon name="chevron" size={14} /></button></li>)}</ul></Tray>
    <Note>Press a layer to open it as a selected element.</Note>
  </div>;
}
