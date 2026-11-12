import { ChannelType, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { config } from './config.js';
import { read, write } from './store.js';

const stateName = 'status.json';
const colors = { online: 0x57f287, offline: 0xed4245 };
const channelNames = ['🟢・mercury-estado', '🔴・mercury-estado'];
const now = () => Math.floor(Date.now() / 1000);

const statusEmbed = online => new EmbedBuilder()
  .setColor(online ? colors.online : colors.offline)
  .setTitle(online ? '☿ MERCURY // SISTEMA EN LÍNEA' : '☿ MERCURY // SIN PULSO')
  .setDescription(online
    ? 'Mercury está conectado y listo para ayudarte.'
    : 'Mercury no ha enviado un pulso durante más de cinco minutos. Puede estar apagado o sin conexión.')
  .addFields(
    { name: online ? '🟢 Estado' : '🔴 Estado', value: online ? 'Operativo' : 'Revisión necesaria', inline: true },
    { name: '🫀 Último pulso', value: online ? `<t:${now()}:R>` : 'Hace más de cinco minutos', inline: true },
    { name: '📡 Monitor', value: 'Mercury actualiza este panel cada minuto.' },
  )
  .setFooter({ text: 'MERCURY · Panel automático' })
  .setTimestamp();

function publicReadOnly(guild, botId) {
  return [
    { id: guild.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory], deny: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.AddReactions, PermissionFlagsBits.CreatePublicThreads, PermissionFlagsBits.CreatePrivateThreads, PermissionFlagsBits.SendMessagesInThreads] },
    { id: botId, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.ManageMessages] },
  ];
}

export async function ensureStatus(guild, botId) {
  const state = read(stateName, { guilds: {} });
  const saved = state.guilds[guild.id] ??= {};
  let channel = saved.channelId && await guild.channels.fetch(saved.channelId).catch(() => null);
  if (channel?.type !== ChannelType.GuildText) channel = null;
  if (!channel) channel = guild.channels.cache.find(item => item.type === ChannelType.GuildText && channelNames.includes(item.name));
  const permissions = publicReadOnly(guild, botId);
  if (!channel) channel = await guild.channels.create({ name: channelNames[0], type: ChannelType.GuildText, topic: 'Estado automático de Mercury.', permissionOverwrites: permissions, reason: 'Mercury: panel de estado' });
  await channel.edit({ name: channelNames[0], topic: 'Mercury · Solo el bot puede escribir en este canal.', permissionOverwrites: permissions, reason: 'Mercury: canal público de solo lectura' });
  await channel.setPosition(0, { reason: 'Mercury: panel visible arriba del servidor' }).catch(() => {});
  saved.channelId = channel.id;
  let message = saved.messageId && await channel.messages.fetch(saved.messageId).catch(() => null);
  if (!message) message = await channel.send({ embeds: [statusEmbed(true)] });
  else await message.edit({ embeds: [statusEmbed(true)] });
  saved.messageId = message.id;
  write(stateName, state);
  return { channel, message };
}

export async function heartbeat(client) {
  const state = read(stateName, { guilds: {} });
  let completed = 0;
  for (const guildId of config.guildIds) {
    try {
      const guild = await client.guilds.fetch(guildId);
      await guild.channels.fetch();
      await ensureStatus(guild, client.user.id);
      completed += 1;
    } catch (error) {
      console.error(`Estado no actualizado en ${guildId}: ${error.message}`);
    }
  }
  if (completed === config.guildIds.length) write('heartbeat.json', { lastPulseAt: new Date().toISOString(), guilds: read(stateName, { guilds: {} }).guilds });
}

export function startHeartbeat(client) {
  heartbeat(client).catch(error => console.error('Error de pulso:', error));
  setInterval(() => heartbeat(client).catch(error => console.error('Error de pulso:', error)), 60_000).unref();
}
