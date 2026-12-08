const DETAIL_PATHS = new Map([
  ['conversion', '/pages/serviceDetails/index'],
  ['acquisition', '/pages/acquisitionDetails/index'],
  ['live', '/pages/liveDetails/index'],
]);

export function serviceDetailPath(service) {
  return DETAIL_PATHS.get(service) || '';
}
