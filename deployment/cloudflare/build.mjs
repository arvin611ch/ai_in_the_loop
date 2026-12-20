// Copy the same-origin frontend (API_BASE='') into the Workers static assets directory.
// Only index.html is published; the Python server files in app/ stay private.
import { copyFile, mkdir } from 'node:fs/promises';

const here = new URL('./', import.meta.url);
await mkdir(new URL('public/', here), { recursive: true });
await copyFile(new URL('../../app/index.html', here), new URL('public/index.html', here));
console.log('Copied app/index.html to deployment/cloudflare/public/');
