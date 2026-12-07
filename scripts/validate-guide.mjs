import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skipped = new Set(['.git', 'node_modules', '.venv', 'output']);
const files = new Map();
await collect(root);
const errors = [];
const required = [
  'README.md', 'README.en.md', 'AGENTS.md', 'llms.txt', 'SECURITY.md', 'THIRD_PARTY_NOTICES.md',
  'agent/deployment.json', 'docs/assets/source/index.html', 'scripts/render-assets.mjs',
  'patches/0001-clarify-native-oauth-state.patch',
];
const localized = [
  'README.md', 'ARCHITECTURE.md', 'VALIDATION.md', 'getting-started/DEPLOY.md',
  'getting-started/PREREQUISITES.md', 'guides/CONCEPTS.md', 'guides/AI-TUTOR.md',
  'guides/OAUTH-PERSISTENCE.md', 'guides/OPERATIONS.md', 'guides/TROUBLESHOOTING.md',
];
for (const name of [...required, ...localized.flatMap(name => ['docs/' + name, 'docs/en/' + name])]) {
  if (!files.has(name)) errors.push('Missing ' + name);
}

let relativeLinks = 0;
const content = new Map();
const secret = /(?:-----BEGIN [A-Z ]*PRIVATE KEY-----|GOCSPX-[A-Za-z0-9_-]{10,}|ya29\.[A-Za-z0-9._-]{12,}|AIza[A-Za-z0-9_-]{30,}|gh[pousr]_[A-Za-z0-9]{30,})/;
for (const [name, fullPath] of files) {
  if (name.endsWith('.svg')) errors.push('SVG not allowed: ' + name);
  if (!/\.(?:md|txt|json|mjs|html|css|sh|py|patch|ya?ml)$/.test(name)) continue;
  const text = await readFile(fullPath, 'utf8');
  content.set(name, text);
  if (name !== 'scripts/validate-guide.mjs' && secret.test(text)) errors.push('Sensitive pattern in ' + name);
  if (/\.(?:html|css)$/.test(name) && /<svg\b|url\([^)]*\.svg\b|image\/svg/i.test(text)) {
    errors.push('SVG reference in ' + name);
  }
  if (!name.endsWith('.md') && name !== 'llms.txt') continue;
  for (const match of text.matchAll(/!?\[[^\]\n]+\]\(([^()\s]+)\)/g)) {
    const link = match[1];
    if (/^[a-z]+:|^#/.test(link)) continue;
    relativeLinks++;
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(name), decodeURIComponent(link.split('#')[0])));
    if (!(files.has(target) || files.has(target.replace(/\/$/, '') + '/README.md'))) {
      errors.push(name + ' links to missing ' + target);
    }
    if (match[0].startsWith('![') && !target.endsWith('.png')) errors.push('Image is not a PNG: ' + target);
  }
}

const manifest = JSON.parse(content.get('agent/deployment.json') ?? '{}');
const sha = manifest.upstream?.commit;
if (!/^[0-9a-f]{40}$/.test(sha ?? '')) errors.push('Invalid pinned SHA');
for (const name of ['scripts/prepare-source.sh', 'scripts/deploy-lab.sh', 'docs/getting-started/DEPLOY.md', 'docs/en/getting-started/DEPLOY.md']) {
  if (!content.get(name)?.includes(sha)) errors.push(name + ' does not use the manifest SHA');
}
const known = new Set();
for (const step of manifest.steps ?? []) {
  if (known.has(step.id) || !step.dependsOn.every(id => known.has(id))) errors.push('Invalid dependency order at ' + step.id);
  known.add(step.id);
  if (!step.pass || !step.stop || !step.approval || !step.command) errors.push('Incomplete checkpoint ' + step.id);
  if (!Array.isArray(step.evidenceReferences) || !step.evidenceReferences.length ||
      !step.evidenceReferences.every(reference => files.has(reference))) {
    errors.push('Missing evidence reference for checkpoint ' + step.id);
  }
}
for (const id of ['read', 'source', 'setup', 'private', 'issuer', 'public', 'smoke', 'client', 'operate']) {
  if (!known.has(id)) errors.push('Missing checkpoint ' + id);
}
if (manifest.experimental?.installable !== false) errors.push('Experimental path must stay non-installable');

const diagrams = ['architecture', 'oauth', 'storage', 'lifecycle', 'secrets', 'deploy', 'diagnose', 'upstream'];
const sizes = new Map([
  ['cover', [1600, 520]], ...diagrams.map(name => [name, [1600, 900]]),
  ['social-github', [1280, 640]], ['social-linkedin', [1280, 640]],
]);
let assets = 0;
for (const [slug, [width, height]] of sizes) {
  for (const language of ['pt', 'en']) {
    const name = 'docs/assets/png/' + slug + '.' + language + '.png';
    const fullPath = files.get(name);
    if (!fullPath) {
      errors.push('Missing ' + name);
      continue;
    }
    const png = await readFile(fullPath);
    if (png.length < 24 || !png.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) ||
        png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
      errors.push('Invalid PNG or dimensions: ' + name);
    } else {
      assets++;
    }
  }
}
if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log('Guide OK: ' + relativeLinks + ' relative links; ' + assets + ' PNGs; ' + known.size + ' ordered checkpoints.');
}

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (skipped.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(absolute);
    else if (entry.isFile()) files.set(path.relative(root, absolute).split(path.sep).join('/'), absolute);
  }
}
