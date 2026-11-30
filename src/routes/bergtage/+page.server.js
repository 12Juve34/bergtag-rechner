import { datenbank } from '#lib/server/db.js';
import { besitzer, fuerBrowser } from '#lib/server/plaene.js';
export async function load({ cookies, url }) {
  const owner = besitzer(cookies, url);
  try {
    const plaene = await (
      await datenbank()
    )
      .collection('bergtage')
      .find({ besitzer: owner, geloescht: { $ne: true } })
      .sort({ erstellt: -1 })
      .limit(100)
      .toArray();
    return {
      plaene: plaene.map(fuerBrowser),
      dbFehler: false,
      geloescht: url.searchParams.get('status') === 'geloescht',
    };
  } catch {
    return { plaene: [], dbFehler: true };
  }
}
