import { fail, redirect } from '@sveltejs/kit';
import {
  besitzer,
  ladePlan,
  fuerBrowser,
  verbindungsHinweis,
} from '#lib/server/plaene.js';
import { datenbank } from '#lib/server/db.js';
export async function load({ params, cookies, url }) {
  return {
    plan: fuerBrowser(await ladePlan(params.id, besitzer(cookies, url))),
  };
}
export const actions = {
  default: async ({ request, params, cookies, url }) => {
    const owner = besitzer(cookies, url);
    await ladePlan(params.id, owner);
    if ((await request.formData()).get('bestaetigt') !== 'ja')
      return fail(400, {
        meldung: 'Bitte bestätige, dass du diesen Bergtag löschen möchtest.',
      });
    try {
      // Nicht öffentlich anzeigen; Daten bleiben für eine spätere Wiederherstellung erhalten.
      await (
        await datenbank()
      )
        .collection('bergtage')
        .updateOne(
          { _id: params.id, besitzer: owner },
          { $set: { geloescht: true, geaendert: new Date() } },
        );
    } catch {
      return fail(503, { meldung: verbindungsHinweis });
    }
    redirect(303, '/bergtage?status=geloescht');
  },
};
