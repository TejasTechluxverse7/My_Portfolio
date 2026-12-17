import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const indexPath = path.join(distDir, 'index.html');
const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;

async function main() {
  const { render } = await import(ssrEntryUrl);
  const appHtml = render();
  const template = fs.readFileSync(indexPath, 'utf-8');

  if (!template.includes('<!--app-html-->')) {
    throw new Error('Prerender marker <!--app-html--> not found in dist/index.html');
  }

  const finalHtml = template.replace('<!--app-html-->', appHtml);
  fs.writeFileSync(indexPath, finalHtml, 'utf-8');

  if (fs.existsSync(ssrDir)) {
    fs.rmSync(ssrDir, { recursive: true, force: true });
  }

  console.log(`Pre-rendered ${appHtml.length} chars into dist/index.html`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
