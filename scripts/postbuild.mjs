// Runs after every build: makes the client rendered shell available as 404.html
// so unknown links show the branded 404 page on static hosts.
import { copyFileSync, existsSync } from 'node:fs';

const dir = 'dist/avyu-angular/browser';
const shell = existsSync(`${dir}/index.csr.html`) ? `${dir}/index.csr.html` : `${dir}/index.html`;
copyFileSync(shell, `${dir}/404.html`);
console.log('postbuild: 404.html created');
