import { PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';

export const commands = [
  new SlashCommandBuilder().setName('ping').setDescription('Comprueba si Mercury está conectado.'),
  new SlashCommandBuilder().setName('ayuda').setDescription('Muestra qué puede hacer Mercury.'),
  new SlashCommandBuilder()
    .setName('configurar')
    .setDescription('Prepara los canales básicos de Mercury.')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addSubcommand(subcommand => subcommand.setName('estado').setDescription('Crea o repara el panel público de estado.'))
    .addSubcommand(subcommand => subcommand.setName('bienvenida').setDescription('Crea o repara el canal de bienvenida.')),
].map(command => command.toJSON());
