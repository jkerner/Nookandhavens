// Only read the public combined-cabins listing. No visitor-supplied URLs.
const listing = 'https://book.hostfully.com/highland-lake-estate-maple-lodge-camelback/property-details/b3d90318-fa26-4551-aca6-970133bbfcbd/2%20Lake%20Cabins%20%7C%20Pool+HotTub%20%7C%20Game%20Room%20&%20Courts';
const prefix = 'https://img.hfcdn.net/c4dc5202-4639-479f-bbfe-fb8f56f0727b/photos/';

module.exports = async function handler(req, res) {
  try {
    const page = await fetch(listing, { headers: { Accept: 'text/html' }, signal: AbortSignal.timeout(12000) });
    if (!page.ok) throw new Error('Listing unavailable');
    const html = await page.text();
    // Hostfully may supply the cover as social metadata or a preload before rendering the gallery.
    const markup = html.replaceAll('\\/', '/').replaceAll(/%2F/gi, '/').replaceAll(/%3A/gi, ':');
    const tags = markup.match(/<(?:img|meta|link)\b[^>]*>/gi) || [];
    function firstPhoto(text) {
      const id = text.split(prefix)[1]?.match(/^[a-f0-9-]{36}/i)?.[0];
      return id && prefix + id;
    }
    const cover = firstPhoto(tags.filter(t => /^<img/i.test(t)).join(' ')) ||
      firstPhoto(tags.filter(t => /og:image|twitter:image|preload/i.test(t)).join(' ')) ||
      firstPhoto(markup);
    if (!cover) throw new Error('No public cover found');
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=3600');
    return res.status(200).json([cover]);
  } catch (error) {
    console.warn('Cabin gallery:', error.message);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json([]);
  }
};
