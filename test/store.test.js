import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { file, read, write } from '../src/store.js';

const name = `prueba-${process.pid}.json`;

test('read devuelve el valor por defecto si el archivo no existe', () => {
  assert.deepEqual(read(`no-existe-${process.pid}.json`, { guilds: {} }), { guilds: {} });
});

test('write y read guardan y recuperan el mismo JSON', (t) => {
  t.after(() => fs.rmSync(file(name), { force: true }));
  write(name, { guilds: { 123: { channelId: '456' } } });
  assert.deepEqual(read(name, null), { guilds: { 123: { channelId: '456' } } });
});
