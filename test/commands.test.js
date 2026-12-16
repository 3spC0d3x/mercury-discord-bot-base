import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PermissionFlagsBits } from 'discord.js';
import { commands } from '../src/commands.js';

test('define /ping, /ayuda y /configurar', () => {
  assert.deepEqual(commands.map(c => c.name), ['ping', 'ayuda', 'configurar']);
});

test('los nombres cumplen las reglas de Discord', () => {
  for (const c of commands) {
    assert.match(c.name, /^[a-z0-9_-]{1,32}$/);
    assert.ok(c.description.length >= 1 && c.description.length <= 100, c.name);
  }
});

test('/configurar exige Gestionar servidor y tiene estado y bienvenida', () => {
  const conf = commands.find(c => c.name === 'configurar');
  assert.equal(conf.default_member_permissions, String(PermissionFlagsBits.ManageGuild));
  assert.deepEqual(conf.options.map(o => o.name).sort(), ['bienvenida', 'estado']);
});
