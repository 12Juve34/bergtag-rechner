import { defineEnvVars } from '@sveltejs/kit/env';

// Nur auf dem Server verfügbar, Werte stehen in .env bzw. Netlify.
export const variables = defineEnvVars({ MONGODB_URI: {}, MONGODB_DB: {} });
