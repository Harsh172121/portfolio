const path = require('node:path');
const { cp, mkdir, copyFile } = require('node:fs/promises');

const root = path.resolve(__dirname, '..');
const publishDirectory = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(root, 'dist');
const publicFiles = [
  'index.html',
  'resume.html',
  'favicon.svg',
  'google3e00297bf89971c5.html',
  'site.webmanifest',
  'robots.txt',
  'sitemap.xml',
  'styles.css',
  'script.js',
];
const publicDirectories = ['assets', 'images', 'css', 'js'];

async function buildStaticSite() {
  await mkdir(publishDirectory, { recursive: true });

  for (const file of publicFiles) {
    await copyFile(path.join(root, file), path.join(publishDirectory, file));
  }

  for (const directory of publicDirectories) {
    await cp(path.join(root, directory), path.join(publishDirectory, directory), {
      recursive: true,
      force: true,
      filter(source) {
        const relativePath = path.relative(root, source);
        return !relativePath.split(path.sep).some((part) => (
          part.startsWith('.') || part === 'node_modules'
        ));
      },
    });
  }
}

buildStaticSite().catch(() => {
  console.error('Static site build failed.');
  process.exitCode = 1;
});
