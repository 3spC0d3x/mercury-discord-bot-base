import fs from 'node:fs';
import { config } from './config.js';
import { file, read, write } from './store.js';

const lock = file('watchdog.lock');
const staleAfter = 5 * 60_000;
const alive = pid => { try { process.kill(pid, 0); return true; } catch { return false; } };
const running = read('watchdog.lock', null);
if (running?.pid && alive(running.pid)) process.exit(0);
write('watchdog.lock', { pid: process.pid, startedAt: new Date().toISOString() });
for (const signal of ['SIGINT', 'SIGTERM', 'exit']) process.once(signal, () => { try { if (read('watchdog.lock', {}).pid === process.pid) fs.unlinkSync(lock); } catch {} });

const offlineEmbed = () => ({
  color: 0xed4245,
  title: '☿ MERCURY // SIN PULSO',
  description: 'Mercury no ha enviado un pulso durante más de cinco minutos. Puede estar apagado o sin conexión.',
  fields: [
    { name: '🔴 Estado', value: 'Revisión necesaria', inline: true },
    { name: '🫀 Último pulso', value: 'Hace más de cinco minutos', inline: true },
    { name: '📡 Monitor', value: 'Se pondrá verde automáticamente cuando Mercury vuelva.' },
  ],
  footer: { text: 'MERCURY · Panel automático' },
  timestamp: new Date().toISOString(),
});

async function discord(route, options = {}) {
  const response = await fetch(`https://discord.com/api/v10${route}`, {
    ...options,
    headers: { Authorization: `Bot ${config.token}`, 'Content-Type': 'application/json', ...(options.headers ?? {}) },
  });
  if (!response.ok) throw new Error(`Discord respondió ${response.status}`);
  return response.status === 204 ? null : response.json();
}

async function markOffline(status) {
  for (const item of Object.values(status.guilds ?? {})) {
    if (!item.channelId || !item.messageId) continue;
    await discord(`/channels/${item.channelId}`, { method: 'PATCH', body: JSON.stringify({ name: '🔴・mercury-estado', topic: 'Mercury · Sin pulso durante más de cinco minutos.' }) });
    await discord(`/channels/${item.channelId}/messages/${item.messageId}`, { method: 'PATCH', body: JSON.stringify({ embeds: [offlineEmbed()] }) });
  }
}

async function check() {
  const heartbeat = read('heartbeat.json', null);
  const date = heartbeat?.lastPulseAt ? Date.parse(heartbeat.lastPulseAt) : 0;
  if (!date || Date.now() - date <= staleAfter) return;
  const state = read('watchdog.json', {});
  if (state.offlineFor === heartbeat.lastPulseAt) return;
  await markOffline(heartbeat);
  write('watchdog.json', { offlineFor: heartbeat.lastPulseAt });
  console.log('Mercury marcado como sin pulso.');
}

check().catch(error => console.error(error.message));
setInterval(() => check().catch(error => console.error(error.message)), 60_000);
