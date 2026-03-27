import fs from 'fs';
import https from 'https';

const downloadFile = (url, path) => {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        fs.writeFileSync(path, data);
        resolve();
      });
    }).on('error', reject);
  });
};

const run = async () => {
  try {
    await downloadFile('https://dhruvsonagra.me/assets/index-CuxYqhXC.js', 'c:\\Users\\Dharmi\\OneDrive\\Desktop\\PORTFOLIO1\\reference.js');
    await downloadFile('https://dhruvsonagra.me/assets/index-CF7efBvk.css', 'c:\\Users\\Dharmi\\OneDrive\\Desktop\\PORTFOLIO1\\reference.css');
    console.log('Downloaded JS and CSS chunks successfully.');
  } catch (err) {
    console.error(err);
  }
};

run();
