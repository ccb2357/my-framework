import fs from 'node:fs';
export function readConfiguration() {
  const source = JSON.parse(fs.readFileSync(new URL('../.foundation.public.json', import.meta.url), 'utf8'));
  const result = {};
  for (const key of ['name', 'slug', 'locale', 'websiteUrl', 'pwaUrl', 'buildId']) {
    if (typeof source[key] !== 'string' || (key !== 'pwaUrl' && !source[key])) throw new Error('Execute o bootstrap para preparar a configuração pública do website.');
    result[key] = source[key];
  }
  for (const key of ['websiteUrl', 'pwaUrl']) {
    if (!result[key]) continue;
    const url = new URL(result[key]);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Origem pública inválida.');
  }
  if (source.backendEnabled !== undefined && typeof source.backendEnabled !== 'boolean') throw new Error('backendEnabled inválido.');
  result.backendEnabled = source.backendEnabled !== false;
  return result;
}
