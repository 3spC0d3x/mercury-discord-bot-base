import { ChannelType, EmbedBuilder, PermissionFlagsBits } from 'discord.js';
import { read, write } from './store.js';

const stateName = 'welcome.json';

export async function ensureWelcome(guild, botId) {
  const state = read(stateName, { guilds: {} });
  const saved = state.guilds[guild.id] ??= {};
  let channel = saved.channelId && await guild.channels.fetch(saved.channelId).catch(() => null);
  if (channel?.type !== ChannelType.GuildText) channel = null;
  if (!channel) channel = guild.channels.cache.find(item => item.type === ChannelType.GuildText && item.name === '👋・bienvenida');
  const permissions = [
    { id: guild.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory], deny: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.AddReactions] },
    { id: botId, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
  ];
  if (!channel) channel = await guild.channels.create({ name: '👋・bienvenida', type: ChannelType.GuildText, topic: 'Bienvenida automática de Mercury.', permissionOverwrites: permissions, reason: 'Mercury: bienvenida' });
  await channel.edit({ permissionOverwrites: permissions, reason: 'Mercury: canal de bienvenida solo lectura' });
  saved.channelId = channel.id;
  write(stateName, state);
  return channel;
}

export async function welcome(member) {
  const state = read(stateName, { guilds: {} });
  const channelId = state.guilds[member.guild.id]?.channelId;
  const channel = channelId && await member.guild.channels.fetch(channelId).catch(() => null);
  if (!channel?.isTextBased()) return;
  await channel.send({
    content: `${member}`,
    embeds: [new EmbedBuilder()
      .setColor(0xa855f7)
      .setTitle('☿ MERCURY // NUEVO MIEMBRO')
      .setDescription(`Bienvenido/a a **${member.guild.name}**, ${member}. Esperamos que disfrutes tu estancia.`)
      .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
      .setFooter({ text: 'MERCURY · Bienvenida automática' })
      .setTimestamp()],
  });
}
