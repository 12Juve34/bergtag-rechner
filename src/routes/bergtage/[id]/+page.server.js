import { besitzer, ladePlan, fuerBrowser } from '#lib/server/plaene.js';
export async function load({ params, cookies, url }) {
  const plan = await ladePlan(params.id, besitzer(cookies, url));
  const status = url.searchParams.get('status');
  return {
    plan: fuerBrowser(plan),
    meldung:
      status === 'gespeichert'
        ? 'Dein Bergtag ist gespeichert.'
        : status === 'geaendert'
          ? 'Deine Änderungen sind gespeichert. Der Preis wurde neu berechnet.'
          : '',
  };
}
