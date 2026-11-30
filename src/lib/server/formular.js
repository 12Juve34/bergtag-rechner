import { randomUUID } from 'node:crypto';
import { fail, redirect } from '@sveltejs/kit';
import { ladeGebiete, datenbank } from './db.js';
import { pruefeEingaben, berechnePreis } from '#lib/preis.js';
import { besitzer, ladePlan, verbindungsHinweis } from './plaene.js';

export function formularAktionen(bearbeiten = false) {
  async function auswerten(event, speichern) {
    const daten = await event.request.formData();
    // Bei Fehlern nur bekannte Eingabefelder zurückgeben, niemals geheime Serverdaten.
    let gebiete;
    try {
      gebiete = await ladeGebiete();
    } catch {
      return fail(503, {
        meldung: verbindungsHinweis,
        werte: Object.fromEntries(daten),
        fehler: {},
      });
    }
    const { werte, fehler } = pruefeEingaben(daten, gebiete);
    if (Object.keys(fehler).length)
      return fail(400, {
        werte,
        fehler,
        meldung: 'Bitte prüfe die markierten Angaben.',
      });
    const gebiet = gebiete.find((g) => g.id === werte.ziel);
    const preis = berechnePreis(werte, gebiet);
    if (!speichern) return { werte, preis, fehler: {} };
    const owner = besitzer(event.cookies, event.url);
    const id = bearbeiten ? event.params.id : randomUUID();
    if (bearbeiten) await ladePlan(id, owner);
    try {
      const collection = (await datenbank()).collection('bergtage');
      if (bearbeiten) {
        const result = await collection.updateOne(
          { _id: id, besitzer: owner, geloescht: { $ne: true } },
          { $set: { werte, preis, geaendert: new Date() } },
        );
        if (!result.matchedCount)
          return fail(409, {
            werte,
            preis,
            fehler: {},
            meldung:
              'Dieser Plan wurde inzwischen gelöscht. Bitte lege einen neuen Bergtag an.',
          });
      } else
        await collection.insertOne({
          _id: id,
          besitzer: owner,
          werte,
          preis,
          erstellt: new Date(),
          geaendert: new Date(),
          geloescht: false,
        });
    } catch {
      return fail(503, {
        werte,
        preis,
        fehler: {},
        meldung: verbindungsHinweis,
      });
    }
    redirect(
      303,
      `/bergtage/${id}?status=${bearbeiten ? 'geaendert' : 'gespeichert'}`,
    );
  }
  return {
    berechnen: (event) => auswerten(event, false),
    speichern: (event) => auswerten(event, true),
  };
}
