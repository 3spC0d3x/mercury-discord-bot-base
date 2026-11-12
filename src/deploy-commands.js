import { REST, Routes } from 'discord.js';
import { commands } from './commands.js';
import { config } from './config.js';

const rest = new REST({ version: '10' }).setToken(config.token);
for (const guildId of config.guildIds) {
  await rest.put(Routes.applicationGuildCommands(config.clientId, guildId), { body: commands });
  console.log(`Comandos registrados en ${guildId}.`);
}
