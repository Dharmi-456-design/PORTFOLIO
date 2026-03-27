import fs from 'fs';
import https from 'https';

https.get('https://dhruvsonagra.me/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('c:\\Users\\Dharmi\\OneDrive\\Desktop\\PORTFOLIO1\\reference.html', data);
    console.log('Saved to reference.html');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
