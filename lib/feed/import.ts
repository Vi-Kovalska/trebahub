import { gunzipSync } from 'zlib';
import { XMLParser } from 'fast-xml-parser';

const FEED_URL = process.env.OTD_FEED_URL!;

export async function fetchAndParseFeed() {
  if (!FEED_URL) throw new Error('OTD_FEED_URL is not set');

  const res = await fetch(FEED_URL, {
    headers: { 'Accept-Encoding': 'gzip' },
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Feed fetch failed: ${res.status}`);

  const arrayBuffer = await res.arrayBuffer();
  const xmlText = gunzipSync(Buffer.from(arrayBuffer)).toString('utf-8');

  const parser = new XMLParser({
    ignoreAttributes: false,
    isArray: (name) => ['item', 'offer'].includes(name),
  });
  const parsed = parser.parse(xmlText);

  return (
    parsed?.rss?.channel?.item ??
    parsed?.yml_catalog?.shop?.offers?.offer ??
    []
  );
}