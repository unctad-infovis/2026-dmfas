import Highcharts from 'highcharts';
import 'highcharts/modules/map';
import 'highcharts/modules/pattern-fill';
import createMaplineSeries from '@unctad-infovis/map-tools/CreateMaplineSeries.js';
import getColor from '@unctad-infovis/map-tools/GetColor.js';
import processTopoObject from '@unctad-infovis/map-tools/ProcessTopoObject.js';
import processTopoObjectPolygons from '@unctad-infovis/map-tools/ProcessTopoObjectPolygons.js';
import countries from '../../data/countries.json';
import { asset } from './asset.js';
import { getMapVersion, mapVersionCategories } from './MapVersions.js';

let pending;
/** Share parsing and geometry preparation between map instances; failed loads can be retried. */
export function loadMapData() {
  if (!pending)
    pending = fetch(asset('assets/data/worldmap-economies-54030.topo.json'))
      .then(response => {
        if (!response.ok) throw Error('Map unavailable');
        return response.json();
      })
      .then(topology => {
        const data = Object.entries(countries).map(([code, country]) => ({ code, value: getMapVersion(country).id }));
        const byCode = new Map(data.map(row => [row.code, row]));
        const colors = new Map(mapVersionCategories.map(category => [category.id, category.color]));
        const polygons = processTopoObjectPolygons(topology, 'economies-color');
        const points = polygons.map(region => {
          const code = region.properties.code;
          const value = byCode.get(code)?.value ?? null;
          return {
            code,
            name: countries[code]?.n || code,
            value,
            color: getColor(
              { ...region.properties, value },
              data,
              ['156', '158', '344', '446'],
              v => colors.get(v) || '#dfe9ef'
            )
          };
        });
        const borders = [
          ['solid_borders', 'plain-borders', 'Solid'],
          ['dash_dot_borders', 'dash-dotted-borders', 'DashDot'],
          ['dot_borders', 'dotted-borders', 'Dot'],
          ['dash_borders', 'dashed-borders', 'Dash']
        ].map(([name, object, dash]) => ({
          ...createMaplineSeries(name, processTopoObject(topology, object), dash),
          enableMouseTracking: false,
          showInLegend: false,
          className: 'dmfas-boundary-layer'
        }));
        return { polygons, points, borders };
      })
      .catch(error => {
        pending = undefined;
        throw error;
      });
  return pending;
}

/** Give Highcharts its own mutable geometry while retaining a reusable prepared cache. */
export function createDmfasMap(container, onRender, prepared) {
  return Highcharts.mapChart(container, {
    chart: {
      backgroundColor: 'transparent',
      reflow: false,
      animation: false,
      spacing: [0, 0, 0, 0],
      height: (container.clientWidth * 597.1) / 1400,
      events: {
        render() {
          onRender(this);
        }
      }
    },
    accessibility: { enabled: false },
    credits: { enabled: false },
    title: { text: null },
    legend: { enabled: false },
    tooltip: { enabled: false },
    exporting: { enabled: false },
    mapNavigation: { enabled: false },
    plotOptions: { series: { animation: false, states: { inactive: { enabled: false } } } },
    series: [
      {
        type: 'map',
        name: 'DMFAS user countries',
        mapData: structuredClone(prepared.polygons),
        joinBy: ['code', 'code'],
        borderWidth: 0,
        nullColor: '#dfe9ef',
        data: structuredClone(prepared.points),
        states: { hover: { color: '#ed1847', borderWidth: 0 }, inactive: { enabled: false } }
      },
      ...structuredClone(prepared.borders)
    ]
  });
}
