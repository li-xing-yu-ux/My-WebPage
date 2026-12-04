const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const qrcode = require('./vendor/qrcode.cjs');

const root = fs.realpathSync(__dirname);
const port = 8787;
const addresses = Object.entries(os.networkInterfaces()).flatMap(([name, entries]) =>
    entries.filter(entry => !entry.internal && entry.family === 'IPv4')
        .map(entry => ({ name, address: entry.address }))
);
const privateAddresses = addresses.filter(({ address }) => /^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.)/.test(address));
const preferred = privateAddresses.find(({ name }) => /wi[- ]?fi|wlan|wireless/i.test(name));
const host = (preferred ?? privateAddresses[0])?.address;

if (!host) {
    console.error('请先连接 Wi-Fi 或局域网，再启动扫码预览。');
    process.exit(1);
}

const origin = 'http://' + host + ':' + port;
const supportUrl = origin + '/support.html';
const qr = qrcode(0, 'M');
qr.addData(supportUrl);
qr.make();
const qrFile = path.join(root, 'img', 'odyssey-support-qr.svg');

const pages = new Set([
    'index.html', 'support.html', 'route.html', 'style.css', 'route.css',
    'script.js', 'route.js', 'route-data.js', 'vendor/matter.min.js'
]);
const types = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
    '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.avif': 'image/avif',
    '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf'
};

const server = http.createServer((request, response) => {
    if (!['GET', 'HEAD'].includes(request.method)) {
        response.writeHead(405, { Allow: 'GET, HEAD' }).end();
        return;
    }
    try {
        const pathname = decodeURIComponent(new URL(request.url, origin).pathname);
        const name = pathname === '/' ? 'index.html' : pathname.slice(1);
        const extension = path.extname(name).toLowerCase();
        const contentType = types[extension];
        const asset = /^(img|字体)\/[^/\\]+$/.test(name);
        if (!contentType || (!asset && !pages.has(name))) {
            response.writeHead(404).end();
            return;
        }
        const file = fs.realpathSync(path.join(root, name));
        const relative = path.relative(root, file);
        const stat = fs.statSync(file);
        if (path.isAbsolute(relative) || relative.startsWith('..') || !stat.isFile()) {
            response.writeHead(404).end();
            return;
        }
        response.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': stat.size,
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff'
        });
        if (request.method === 'HEAD') response.end();
        else fs.createReadStream(file).on("error", () => response.destroy()).pipe(response);
    } catch {
        response.writeHead(404).end();
    }
});

server.on('error', error => {
    console.error('无法启动局域网预览：' + error.message);
    process.exitCode = 1;
});
server.listen(port, host, () => {
    const svg = qr.createSvgTag({ cellSize: 8, margin: 32 }) + '\n';
    fs.writeFileSync(qrFile, svg, 'utf8');
    console.log('本地网页预览 ' + origin + '/');
    console.log('同一 Wi-Fi 下可扫码打开 ' + supportUrl);
});
