import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('portfolio.html', 'utf-8');
const $ = cheerio.load(html);

console.log('--- ABOUT ---');
console.log($('#about').text().replace(/\s+/g, ' ').substring(0, 1000));

console.log('\n--- SKILLS ---');
console.log($('#skills').text().replace(/\s+/g, ' ').substring(0, 1000));

console.log('\n--- RESUME ---');
console.log($('#resume').text().replace(/\s+/g, ' ').substring(0, 1500));

console.log('\n--- PORTFOLIO ---');
console.log($('#portfolio').text().replace(/\s+/g, ' ').substring(0, 1000));

console.log('\n--- SERVICES ---');
console.log($('#services').text().replace(/\s+/g, ' ').substring(0, 1000));
