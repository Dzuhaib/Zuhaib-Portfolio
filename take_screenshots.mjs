import puppeteer from 'puppeteer';
import path from 'path';

const urls = [
  { name: 'london.png', url: 'https://london-beauties.vercel.app/' },
  { name: 'silo.png', url: 'https://silo-restaurant.vercel.app/' },
  { name: 'realstate.png', url: 'https://realstate-builders.vercel.app/' },
  { name: 'misspa.png', url: 'https://misspasocial.vercel.app/' },
  { name: 'hotel.png', url: 'https://rheinhotel-schulz-flax.vercel.app/' },
  { name: 'csss.png', url: 'https://csss-website.vercel.app/' },
  { name: 'barasti.png', url: 'https://barasti-restaurant.vercel.app/' },
  { name: 'charmed.png', url: 'https://charmedcontentstudio.vercel.app/' },
];

async function run() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1200,800']
  });

  for (const item of urls) {
    try {
      console.log(`Processing: ${item.name} (${item.url})`);
      const page = await browser.newPage();
      await page.setViewport({ width: 1200, height: 800 });
      
      console.log(`  Navigating...`);
      // Wait until there are no more than 0 network connections for at least 500 ms.
      await page.goto(item.url, { waitUntil: 'networkidle0', timeout: 60000 });
      
      console.log(`  Waiting extra 3 seconds for animations/fonts to finish...`);
      await new Promise(r => setTimeout(r, 3000));
      
      const dest = path.join(process.cwd(), 'public', 'projects', item.name);
      await page.screenshot({ path: dest, type: 'png' });
      
      console.log(`  Saved screenshot to ${dest}`);
      await page.close();
    } catch (error) {
      console.error(`Error processing ${item.name}: ${error.message}`);
    }
  }

  await browser.close();
  console.log('Done.');
}

run();
