import { config } from './config.js';

export async function fetchCharacters(search = '') {
  const url = new URL(config.apiBaseUrl);
  if (search.trim()) url.searchParams.set('name', search.trim());
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.requestTimeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`Collection service returned ${response.status}`);
    const data = await response.json();
    if (!data || !Array.isArray(data.results)) throw new Error('The collection service returned an invalid response.');
    return data.results.map(item => ({
      id: item.id,
      name: item.name,
      image: item.image,
      species: item.species,
      status: item.status,
      location: { name: item.location?.name || 'Unknown' }
    }));
  } finally {
    clearTimeout(timeout);
  }
}
