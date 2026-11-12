const required = name => {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Falta ${name} en el archivo .env.`);
  return value;
};

export const config = {
  token: required('DISCORD_TOKEN'),
  clientId: required('CLIENT_ID'),
  guildIds: [...new Set(`${process.env.GUILD_IDS ?? ''},${process.env.GUILD_ID ?? ''}`.split(',').map(value => value.trim()).filter(Boolean))],
};

if (!config.guildIds.length) throw new Error('Añade al menos una ID en GUILD_IDS o GUILD_ID.');
