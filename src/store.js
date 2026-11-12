import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'data');

export const file = name => path.join(dataDir, name);
export const read = (name, fallback) => {
  try { return JSON.parse(fs.readFileSync(file(name), 'utf8')); } catch { return fallback; }
};
export const write = (name, value) => {
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(file(name), JSON.stringify(value, null, 2));
};
