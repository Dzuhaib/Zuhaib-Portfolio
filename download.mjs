import https from 'https';
import fs from 'fs';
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

const download = (filename, url) => {
  return new Promise((resolve, reject) => {
    const dest = path.join(process.cwd(), 'public', 'projects', filename);
    const thumUrl = `https://image.thum.io/get/width/1200/crop/800/${url}`;
    const file = fs.createWriteStream(dest);

    https.get(thumUrl, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

async function run() {
  for (const item of urls) {
    console.log(`Downloading ${item.name}...`);
    await download(item.name, item.url);
    console.log(`Downloaded ${item.name}`);
  }
}

run();
