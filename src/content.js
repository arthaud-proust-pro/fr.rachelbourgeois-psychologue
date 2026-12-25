import { getCollection } from 'astro:content';

export async function getPublished(collection) {
  const entries = await getCollection(collection, ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.title.localeCompare(b.data.title, 'fr'));
}

// Le cabinet principal a "url: /" et sert de page d'accueil.
export const cabinetPath = (cabinet) => cabinet.data.url || `/cabinets/${cabinet.id}/`;
