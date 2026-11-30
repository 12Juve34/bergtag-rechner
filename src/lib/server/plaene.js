import { randomUUID } from 'node:crypto';
import { error } from '@sveltejs/kit';
import { datenbank } from './db.js';

export const verbindungsHinweis =
  'Deine Bergtage sind gerade nicht erreichbar. Bitte versuche es nochmals. Deine Eingaben bleiben auf dieser Seite erhalten.';
export function besitzer(cookies, url) {
  let id = cookies.get('bergtag_browser');
  if (!id || !/^[a-f0-9-]{36}$/.test(id)) {
    id = randomUUID();
    cookies.set('bergtag_browser', id, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: url.protocol === 'https:',
      maxAge: 60 * 60 * 24 * 365,
    });
  }
  return id;
}
export async function ladePlan(id, owner) {
  if (!/^[a-f0-9-]{36}$/.test(id))
    error(404, 'Diesen Bergtag gibt es hier nicht.');
  let plan;
  try {
    plan = await (
      await datenbank()
    )
      .collection('bergtage')
      .findOne({ _id: id, besitzer: owner, geloescht: { $ne: true } });
  } catch {
    error(503, verbindungsHinweis);
  }
  if (!plan) error(404, 'Diesen Bergtag gibt es in deinem Browser nicht.');
  return plan;
}
export function fuerBrowser(plan) {
  return {
    id: plan._id,
    werte: plan.werte,
    preis: plan.preis,
    erstellt: plan.erstellt.toISOString(),
  };
}
