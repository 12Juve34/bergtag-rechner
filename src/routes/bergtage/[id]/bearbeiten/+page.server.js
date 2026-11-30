import { error } from '@sveltejs/kit';
import {
  besitzer,
  ladePlan,
  fuerBrowser,
  verbindungsHinweis,
} from '#lib/server/plaene.js';
import { ladeGebiete } from '#lib/server/db.js';
import { formularAktionen } from '#lib/server/formular.js';
export async function load({ params, cookies, url }) {
  const plan = await ladePlan(params.id, besitzer(cookies, url));
  try {
    return { plan: fuerBrowser(plan), gebiete: await ladeGebiete() };
  } catch {
    error(503, verbindungsHinweis);
  }
}
export const actions = formularAktionen(true);
