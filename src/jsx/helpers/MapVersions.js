export const mapVersionCategories = [
  { id: 'v53', version: 'DMFAS 5.3', label: 'DMFAS 5.3', color: '#7bb7e1' },
  { id: 'v6', version: 'DMFAS 6', label: 'DMFAS 6', color: '#0077b8' },
  { id: 'v7', version: 'DMFAS 7', label: 'DMFAS 7', color: '#004987' },
  {
    id: 'planned',
    version: 'DMFAS 7 project signed',
    label: 'DMFAS 7 planned · current version unspecified',
    color: '#aea29a'
  }
];
export const getMapVersion = country => mapVersionCategories.find(category => category.version === country.v);
