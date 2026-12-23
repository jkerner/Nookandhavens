// Only read the public combined-cabins listing. No visitor-supplied URLs.
const listing = 'https://book.hostfully.com/highland-lake-estate-maple-lodge-camelback/property-details/b3d90318-fa26-4551-aca6-970133bbfcbd/2%20Lake%20Cabins%20%7C%20Pool+HotTub%20%7C%20Game%20Room%20&%20Courts';
const prefix = 'https://img.hfcdn.net/c4dc5202-4639-479f-bbfe-fb8f56f0727b/photos/';

module.exports = async function handler(req, res) {
  try {
    const page = await fetch(listing, { signal: AbortSignal.timeout(6500) });
    if (!page.ok) throw new Error('Listing unavailable');
    const html = await page.text();
    const photos = new Set();
    for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
      const src = tag.match(/\ssrc=["']([^"']+)["']/i)?.[1];
      if (src?.startsWith(prefix) && /^[a-f0-9-]{36}$/i.test(src.slice(prefix.length))) photos.add(src);
      if (photos.size === 5) break;
    }
    if (!photos.size) throw new Error('No gallery photos found');
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=3600');
    return res.status(200).json([...photos]);
  } catch (error) {
    console.warn('Cabin gallery:', error.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json([]);
  }
};
