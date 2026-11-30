// Wraps src/buoy.html (the same file published as the Claude artifact) into a full
// installable page in www/, adding the head, web-app manifest and offline service worker.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const body = readFileSync(new URL('../src/buoy.html', import.meta.url), 'utf8');
const head = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0B7472">
<meta name="description" content="A free, private companion that helps you set a drink limit, keep to it, and ride out the urge for one more.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon-192.png">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
`;
const tail = `
<script>if('serviceWorker' in navigator && location.protocol.startsWith('http') && !(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())){navigator.serviceWorker.register('sw.js').catch(()=>{});}</script>
</body>
</html>
`;
mkdirSync(new URL('../www/', import.meta.url), { recursive: true });
writeFileSync(new URL('../www/index.html', import.meta.url), head + body + tail);
console.log('Built www/index.html');
