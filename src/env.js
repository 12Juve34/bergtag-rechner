import { defineEnvVars } from '@sveltejs/kit/env';

// Beim Build ist kein Datenbankzugriff nötig. Ohne URI meldet die App
// später einen verständlichen Verbindungsfehler statt den Build abzubrechen.
export const variables = defineEnvVars({
  MONGODB_URI: { schema: (wert) => wert ?? '' },
  MONGODB_DB: { schema: (wert) => wert || 'bergtag-rechner' },
  MONGODB_USER: { schema: (wert) => wert ?? '' },
  MONGODB_PASSWORD: { schema: (wert) => wert ?? '' },
});
