// Only read the public combined-cabins listing. No visitor-supplied URLs.
const listing = 'https://book.hostfully.com/highland-lake-estate-maple-lodge-camelback/property-details/b3d90318-fa26-4551-aca6-970133bbfcbd/2%20Lake%20Cabins%20%7C%20Pool+HotTub%20%7C%20Game%20Room%20&%20Courts';
const prefix = 'https://img.hfcdn.net/c4dc5202-4639-479f-bbfe-fb8f56f0727b/photos/';

let pending;
async function loadCover() {
  const { default: chromium } = await import('@sparticuz/chromium');
  const puppeteer = require('puppeteer-core');
  const browser = await puppeteer.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: 'shell', timeout: 12000
  });
  try {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', request => {
      const skip = ['media', 'font', 'image'].includes(request.resourceType());
      if (skip) request.abort();
      else request.continue();
    });
    await page.goto(listing, { waitUntil: 'domcontentloaded', timeout: 15000 });
    const photo = await page.waitForSelector('img[src^="' + prefix + '"]', { timeout: 12000 });
    const url = await photo.evaluate(img => img.src);
    if (!url.startsWith(prefix) || !/^[a-f0-9-]{36}$/i.test(url.slice(prefix.length))) {
      throw new Error('Unexpected image format');
    }
    return url;
  } finally {
    await browser.close();
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  try {
    pending ||= loadCover().finally(() => { pending = null; });
    const cover = await pending;
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json([cover]);
  } catch (error) {
    console.warn('Cabin gallery:', error.message);
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
    return res.status(200).json([]);
  }
};
