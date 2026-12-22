import fs from 'fs';
import https from 'https';

https.get('https://raw.githubusercontent.com/a7medmo7amed997/Ahmed-Portfolio/master/index.html', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    // A quick hack to remove tags and just print text, or just save it to a file so we can view it
    fs.writeFileSync('portfolio.html', data);
    console.log('Saved to portfolio.html');
  });
}).on('error', (e) => console.error(e));
