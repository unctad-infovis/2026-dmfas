import assert from 'node:assert/strict';
import fs from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer, transformWithOxc } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const read = p => JSON.parse(fs.readFileSync(new URL(p, import.meta.url), 'utf8'));
const normalise = html => {
  const nodes = [];
  for (const match of html.matchAll(/<\/?[\w-]+[^>]*>|[^<>]+/g)) {
    const part = match[0];
    if (part.startsWith('</')) {
      nodes.push(part);
      continue;
    }
    if (part.startsWith('<')) {
      const tag = part.match(/^<([\w-]+)/)[1];
      const attrs = [...part.matchAll(/([\w:-]+)="([^"]*)"/g)]
        .map(([, name, value]) => [
          name,
          /^-?\d+(\.\d+)?$/.test(value) ? String(Math.round(Number(value) * 1e9) / 1e9) : value
        ])
        .sort(([a], [b]) => a.localeCompare(b));
      nodes.push([tag, attrs]);
    } else if (part.trim()) nodes.push(part.trim());
  }
  return nodes;
};
try {
  const baseline = read('./chart-design-baseline.json');
  const charts = read('../src/data/country-debt-charts.json');
  const bars = read('../src/data/debt-comparison.json');
  const { default: ColumnChart } = await server.ssrLoadModule(
    '/node_modules/@unctad-infovis/chart-tools/src/ColumnChart.jsx'
  );
  const { default: ProportionalBars } = await server.ssrLoadModule(
    '/node_modules/@unctad-infovis/chart-tools/src/ProportionalBars.jsx'
  );
  const original = async jsx => {
    const code = (await transformWithOxc(`const node = (${jsx});`, 'baseline.jsx', { jsx: { runtime: 'classic' } }))
      .code;
    return renderToStaticMarkup(new Function('React', `${code}\nreturn node;`)(React));
  };
  for (const [index, [key, config]] of Object.entries(charts).entries()) {
    assert.deepEqual(
      normalise(renderToStaticMarkup(React.createElement(ColumnChart, config))),
      normalise(await original(baseline.svgs[index])),
      `${key} changed design`
    );
    console.log(`PASS: ${key} — geometry, labels, colours and accessibility match original`);
  }
  const { default: RingChart } = await server.ssrLoadModule(
    '/node_modules/@unctad-infovis/chart-tools/src/RingChart.jsx'
  );
  const { default: UnitChart } = await server.ssrLoadModule(
    '/node_modules/@unctad-infovis/chart-tools/src/UnitChart.jsx'
  );
  const ring = renderToStaticMarkup(
    React.createElement(RingChart, {
      percentage: 95,
      svgProps: { className: 'rv6-ring', viewBox: '0 0 120 120', 'aria-hidden': true },
      backgroundClass: 'bg',
      foregroundClass: 'fg'
    })
  );
  assert.deepEqual(normalise(ring.replace(' style="--ring-value:95"', '')), normalise(await original(baseline.ring)));
  const squares = renderToStaticMarkup(
    React.createElement(UnitChart, {
      total: 64,
      active: 46,
      containerProps: { className: 'rv6-squares', role: 'img', 'aria-label': '46 of the 64 user countries' }
    })
  );
  assert.deepEqual(normalise(squares), normalise(await original(baseline.squares)));
  const icon = baseline.people.match(/<svg[\s\S]*?<\/svg>/)[0];
  const iconCode = (
    await transformWithOxc(
      `const node = (${icon.replace('className="on"', 'className={active ? "on" : ""}')});`,
      'icon.jsx',
      { jsx: { runtime: 'classic' } }
    )
  ).code;
  const renderUnit = new Function('React', 'active', `${iconCode}\nreturn node;`).bind(null, React);
  const people = renderToStaticMarkup(
    React.createElement(UnitChart, {
      total: 12,
      activeIndices: [0, 3, 6, 9],
      containerProps: {
        className: 'rv6-people',
        role: 'img',
        'aria-label': 'One third of the officers trained were women'
      },
      renderUnit
    })
  );
  assert.deepEqual(normalise(people), normalise(await original(baseline.people)));
  console.log('PASS: ring, waffle and pictograms — original shapes, units and accessible labels preserved');
  const markup = renderToStaticMarkup(
    React.createElement(ProportionalBars, {
      data: bars,
      max: 111,
      classes: { label: 'lbl', track: 'track', bar: 'bar', value: 'val', inside: 'in', outside: 'out' }
    })
  );
  assert.deepEqual(normalise(markup), normalise(await original(baseline.bars)));
  console.log('PASS: home bars — original markup, classes, percentages and labels preserved');
} finally {
  await server.close();
}
