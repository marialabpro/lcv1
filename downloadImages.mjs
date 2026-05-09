import fs from 'fs';
import https from 'https';
import http from 'http';
import path from 'path';

const PUBLIC_DIR = path.join('public', 'assets');

if (!fs.existsSync(PUBLIC_DIR)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
}

async function download(url, dest) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
                'Referer': 'https://lending-club-v2.vercel.app/'
            }
        };
        client.get(url, options, (res) => {
            if (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 308) {
                let location = res.headers.location;
                if (!location.startsWith('http')) {
                    const urlObj = new URL(url);
                    location = urlObj.origin + location;
                }
                return download(location, dest).then(resolve).catch(reject);
            }
            if (res.statusCode !== 200) {
                console.error(`Failed to download ${url}: ${res.statusCode}`);
                return resolve(false);
            }
            const file = fs.createWriteStream(dest);
            res.pipe(file);
            file.on('finish', () => {
                file.close(resolve(true));
            });
        }).on('error', (err) => {
            if (fs.existsSync(dest)) fs.unlinkSync(dest);
            reject(err);
        });
    });
}

async function processFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf-8');
    
    const regex = /src="([^"]+)"/g;
    let match;
    const replacements = [];
    
    while ((match = regex.exec(content)) !== null) {
        let originalUrl = match[1];
        if (originalUrl.startsWith('/next.svg') || originalUrl.startsWith('/vercel.svg')) continue;
        
        let urlToFetch = originalUrl;
        
        urlToFetch = urlToFetch.replace(/&amp;/g, '&');
        
        if (urlToFetch.startsWith('/')) {
            urlToFetch = `https://lending-club-v2.vercel.app${urlToFetch.replace(/ /g, '%20')}`;
        }
        
        let ext = '.png';
        if (urlToFetch.includes('.svg')) ext = '.svg';
        else if (urlToFetch.includes('.jpg') || urlToFetch.includes('.jpeg')) ext = '.jpg';
        
        // stable hash
        const hash = Math.abs(urlToFetch.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0));
        const filename = 'img_' + hash + ext;
        const destPath = path.join(PUBLIC_DIR, filename);
        const localSrc = `/assets/${filename}`;
        
        if (!fs.existsSync(destPath)) {
            console.log(`Downloading ${urlToFetch} to ${destPath}`);
            try {
                await download(urlToFetch, destPath);
            } catch (e) {
                console.error(`Error downloading ${urlToFetch}`, e);
            }
        }
        
        replacements.push({ original: originalUrl, newUrl: localSrc });
    }
    
    for (const { original, newUrl } of replacements) {
        // escape string for regex
        const escapedOriginal = original.replace(/[.*+?^$\{()|[\]\\]/g, '\\$&');
        content = content.replace(new RegExp(`src="${escapedOriginal}"`, 'g'), `src="${newUrl}"`);
    }
    
    fs.writeFileSync(filePath, content);
    console.log(`Processed ${filePath}`);
}

(async () => {
    await processFile('src/app/page.tsx');
    await processFile('src/app/verify/page.tsx');
})();
