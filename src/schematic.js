// Schematic (coronal view): both kidneys with their ureters, the bladder (size = residual urine, wall =
// detrusor hypertrophy with trabeculation, diverticulum once it decompensates), the prostate with a fixed
// peripheral zone and a transition zone that grows around the urethra (a hollow cavity after surgery), the
// prostatic urethra narrowing with obstruction, α1 receptors fading under α-blockade, and the urinary stream
// thinning as Qmax falls. Built once per entity and language, then only updated, so changes are eased.
import { stage, set, txt, show, place, hot, clamp, esc, KIDNEY, KIDNEY_CUT } from './kit.js';

const BLADDER = 'M0 0 C -58 -4 -96 -40 -96 -96 C -96 -158 -50 -190 0 -190 C 50 -190 96 -158 96 -96 C 96 -40 58 -4 0 0 Z';
const CX = 330, NY = 236; // bladder neck
const KID = [[128, 112], [532, 112]];

function build(e, tr) {
  const L = (k) => esc(tr(`schem.${k}`));
  const kidney = (i) => `<g><g style="transform: translate(${KID[i][0]}px, ${KID[i][1]}px) scale(${i ? 0.5 : -0.5}, 0.5)">
      <path data-r="k${i}" d="${KIDNEY}" fill="url(#gKid)" stroke="#6A201C" stroke-width="2" vector-effect="non-scaling-stroke"/>${KIDNEY_CUT}
      <ellipse data-r="kp${i}" cx="-12" cy="16" rx="9" ry="14" opacity="0" fill="url(#gUri)" stroke="#B98A2E" vector-effect="non-scaling-stroke"/>
    </g></g><path data-r="u${i}" d="" stroke="#D9A08C" stroke-width="3" fill="none" filter="url(#rel)"/>`;
  const alpha = Array.from({ length: 10 }, (_, i) => `<circle data-r="a${i}" cx="0" cy="0" r="3.6" fill="var(--s2)"/>`).join('');
  return `<svg viewBox="60 0 640 420" role="img" aria-label="${L('aria')}">
  ${kidney(0)}${kidney(1)}
  <text data-r="kT" x="${KID[1][0]}" y="${KID[1][1] + 64}" text-anchor="middle" class="small"></text>
  <g data-r="bladder" style="transform: translate(${CX}px, ${NY}px) scale(.7)">
    <path data-r="div" d="M-92 -70 C -140 -80 -140 -20 -94 -36" fill="url(#gUri)" stroke="#C4685F" stroke-width="4" vector-effect="non-scaling-stroke" opacity="0" filter="url(#rel)"/>
    <path data-r="bWall" d="${BLADDER}" fill="url(#gUri)" stroke="#C4685F" stroke-width="3" vector-effect="non-scaling-stroke" filter="url(#relB)"/>
    <path data-r="trab" d="M-80 -60 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0 q10 -14 20 0 q10 14 20 0 M-66 -146 q11 -12 22 0 q11 12 22 0 q11 -12 22 0 q11 12 22 0 q11 -12 22 0 q11 12 22 0" fill="none" stroke="#A8524A" stroke-width="2.4" vector-effect="non-scaling-stroke" opacity="0"/>
  </g>
  <text data-r="bT" x="${CX}" y="${NY - 112}" text-anchor="middle" class="ttl">${L('vejiga')}</text>
  <text data-r="rpm" x="${CX}" y="${NY - 92}" text-anchor="middle" class="val" style="fill:#2A1E06"></text>
  <ellipse data-r="caps" cx="${CX}" cy="${NY + 44}" rx="70" ry="44" fill="url(#gGld)" stroke="#8C4A42" stroke-width="2" filter="url(#relB)"/>
  <ellipse data-r="tz" cx="${CX}" cy="${NY + 40}" rx="30" ry="20" fill="url(#gAde)" stroke="#8A4A22" stroke-width="2" filter="url(#rel)"/>
  ${alpha}
  <path data-r="uOut" d="M${CX} ${NY} V 400" stroke="#C4685F" stroke-width="14" stroke-linecap="round" filter="url(#rel)"/>
  <path data-r="uLum" d="M${CX} ${NY} V 400" stroke="var(--urine)" stroke-width="8"/>
  <path data-r="stream" class="flow" d="M${CX} 402 V 420" stroke="var(--urine-line)" stroke-width="6"/>
  <path data-r="tzLead" d="" stroke="var(--axis)" fill="none"/>
  <text data-r="tzT" x="440" y="270" class="small is-hot"></text>
  <path data-r="pzLead" d="" stroke="var(--axis)" fill="none"/>
  <text data-r="pzT" x="440" y="318" class="small">${L('periferica')}</text>
  <text x="${CX - 14}" y="392" text-anchor="end" class="small">${L('uretra')}</text>
  <text data-r="alfaT" x="214" y="262" text-anchor="end" class="small" style="fill:var(--s1);font-weight:700" opacity="0">${L('alfa')}</text>
  <text data-r="ariT" x="214" y="282" text-anchor="end" class="small" style="fill:var(--s1);font-weight:700" opacity="0">${L('ari')}</text>
  <g>
    <text data-r="ipss" x="440" y="356" class="big"></text>
    <text data-r="qmax" x="440" y="380" class="val"></text>
    <text data-r="psa" x="440" y="400" class="val"></text>
  </g>
</svg>`;
}

export function drawSchematic(box, e, pt, tr) {
  const R = stage(box, `${e.key}|${tr('schem.aria')}`, () => build(e, tr));
  const g = pt.g;
  // bladder
  const comp = clamp((g.ob - 0.3) / 0.6, 0, 1);
  const s = clamp(0.58 + g.rpm / 700, 0.58, 1.08);
  place(R.bladder, CX, NY, s);
  set(R.bWall, { 'stroke-width': 2 + 8 * comp * (1 - 0.6 * g.dec) });
  show(R.trab, comp > 0.2, 0.85);
  show(R.div, g.dec > 0.6); hot(R.div, g.dec > 0.6);
  txt(R.rpm, `${Math.round(g.rpm)} mL`);
  set(R.rpm, { y: NY - 95 * s + 8 });
  set(R.bT, { y: NY - 190 * s - 10 });
  // prostate: peripheral zone fixed, transition zone grows with volume (or is cored out after surgery)
  const rz = Math.min(56, 24 * Math.cbrt(g.vol / 25));
  const cy = NY + 18 + rz * 0.5;
  set(R.caps, { cy, rx: rz + 30, ry: rz * 0.62 + 20 });
  const cav = g.cav > 0.05;
  set(R.tz, { cy, rx: rz, ry: rz * 0.62, fill: cav ? 'var(--surface)' : 'url(#gAde)', 'stroke-dasharray': cav ? '5 4' : '0' });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 2 * Math.PI;
    set(R[`a${i}`], { cx: CX + Math.cos(a) * (rz + 12), cy: cy + Math.sin(a) * (rz * 0.62 + 9), opacity: (1 - g.alfa) * 0.9 + 0.08 });
  }
  const lumen = Math.max(2, 9 - 7 * Math.min(1, g.ob / 1.2));
  set(R.uLum, { 'stroke-width': lumen });
  set(R.stream, { 'stroke-width': clamp(g.qmax / 2.2, 1, 10) });
  set(R.tzLead, { d: `M${CX + rz * 0.7} ${cy - 6} L 432 266` });
  set(R.pzLead, { d: `M${CX + rz + 24} ${cy + 8} L 432 314` });
  txt(R.tzT, `${cav ? tr('schem.cavidad') : tr('schem.transicional')} · ${Math.round(g.vol)} g`);
  show(R.alfaT, g.alfa > 0.3); show(R.ariT, g.ari > 0.05);
  set(R.alfaT, { x: CX - rz - 40, y: cy - 4 }); set(R.ariT, { x: CX - rz - 40, y: cy + 14 });
  // kidneys: the pelvis dilates when chronic retention damages the upper tract
  const h = clamp((g.cr - 0.95) / 0.8, 0, 1);
  for (let i = 0; i < 2; i++) {
    hot(R[`k${i}`], h > 0.05);
    set(R[`kp${i}`], { rx: 9 + 12 * h, ry: 14 + 20 * h, opacity: clamp(h * 6, 0, 0.92) });
    const [kx, ky] = KID[i];
    const hx = kx + (i ? -13 : 13), bx = CX + (i ? 70 : -70) * s, by = NY - 50 * s;
    set(R[`u${i}`], { d: `M${hx} ${ky + 20} C ${hx + (i ? -20 : 20)} ${ky + 90} ${bx + (i ? 30 : -30)} ${by - 10} ${bx} ${by}`, 'stroke-width': 3 + 4 * h, stroke: h > 0.05 ? 'var(--hot)' : '#D9A08C' });
  }
  txt(R.kT, `${tr('schem.rinon')} · Cr ${g.cr.toFixed(2)}`); hot(R.kT, h > 0.05);
  txt(R.ipss, `${tr('schem.guyon')} ${Math.round(g.guyon)} · IPSS ${Math.round(g.ipss)}`);
  txt(R.qmax, `Qmax ${g.qmax.toFixed(1)} mL/s`);
  txt(R.psa, `PSA ${g.psa.toFixed(1)} ng/mL`);
}
