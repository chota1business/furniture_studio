import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('dist/assets', { recursive: true });
await Promise.all([
  copyFile('index.html', 'dist/index.html'),
  copyFile('assets/lounge-reference.jpg', 'dist/assets/lounge-reference.jpg')
]);
