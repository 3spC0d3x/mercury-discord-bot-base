import { Client, EmbedBuilder, Events, GatewayIntentBits, MessageFlags, PermissionFlagsBits } from 'discord.js';
import { config } from './config.js';
import { startHeartbeat, ensureStatus } from './status.js';
import { ensureWelcome, welcome } from './welcome.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });
const managed = guildId => config.guildIds.includes(guildId);

client.once(Events.ClientReady, ready => {
  console.log(`Mercury conectado como ${ready.user.tag}.`);
  ready.user.setPresence({ activities: [{ name: 'proteger comunidades' }], status: 'online' });
  startHeartbeat(client);
});

client.on(Events.GuildMemberAdd, member => {
  if (managed(member.guild.id)) welcome(member).catch(error => console.error('Bienvenida no enviada:', error.message));
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand() || !interaction.guild || !managed(interaction.guild.id)) return;
  try {
    if (interaction.commandName === 'ping') return interaction.reply({ content: `🟢 Mercury responde en **${client.ws.ping} ms**.`, flags: MessageFlags.Ephemeral });
    if (interaction.commandName === 'ayuda') return interaction.reply({
      embeds: [new EmbedBuilder().setColor(0xa855f7).setTitle('☿ MERCURY // AYUDA').setDescription('Bot base de Discord con bienvenida y panel de estado.').addFields(
        { name: '/ping', value: 'Comprueba la conexión.' },
        { name: '/configurar estado', value: 'Crea el panel público de salud.' },
        { name: '/configurar bienvenida', value: 'Crea el canal de bienvenida.' },
      ).setFooter({ text: 'MERCURY · Plantilla base' })],
      flags: MessageFlags.Ephemeral,
    });
    if (interaction.commandName !== 'configurar') return;
    if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) throw new Error('Necesitas el permiso Gestionar servidor.');
    const action = interaction.options.getSubcommand();
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    if (action === 'estado') {
      const { channel } = await ensureStatus(interaction.guild, client.user.id);
      return interaction.editReply(`Panel creado o actualizado en ${channel}.`);
    }
    const channel = await ensureWelcome(interaction.guild, client.user.id);
    return interaction.editReply(`Canal de bienvenida creado o actualizado en ${channel}.`);
  } catch (error) {
    const body = { content: `🔴 ${error.message}`, flags: MessageFlags.Ephemeral };
    if (interaction.deferred || interaction.replied) await interaction.editReply(body); else await interaction.reply(body);
  }
});

client.login(config.token);
