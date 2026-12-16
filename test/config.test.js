import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const configUrl = new URL('../src/config.js', import.meta.url).href;
const cwd = fileURLToPath(new URL('..', import.meta.url));

// Carga config.js en un proceso aparte con un .env falso (nunca usa el real).
function load(env) {
  const code = `const { config } = await import(${JSON.stringify(configUrl)}); console.log(JSON.stringify(config.guildIds));`;
  const clean = { PATH: process.env.PATH, ...env };
  return spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd, env: clean, encoding: 'utf8' });
}

test('falla con un mensaje claro si falta el token', () => {
  const r = load({ CLIENT_ID: '1', GUILD_IDS: '2' });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Falta DISCORD_TOKEN/);
});

test('falla si no hay ningún servidor', () => {
  const r = load({ DISCORD_TOKEN: 'x', CLIENT_ID: '1' });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /GUILD_IDS o GUILD_ID/);
});

test('junta GUILD_IDS y GUILD_ID sin duplicados ni espacios', () => {
  const r = load({ DISCORD_TOKEN: 'x', CLIENT_ID: '1', GUILD_IDS: ' 10, 20 ,,10', GUILD_ID: '20' });
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(JSON.parse(r.stdout), ['10', '20']);
});
