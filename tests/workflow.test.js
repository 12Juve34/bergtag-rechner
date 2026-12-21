import { test } from 'node:test';
import assert from 'node:assert/strict';

// Gegen einen laufenden Entwicklungsserver mit einer Testdatenbank ausführen.
// Es werden nur eigene Testpläne erstellt und am Ende als gelöscht markiert.
const basisUrl = process.env.TEST_BASE_URL || 'http://127.0.0.1:5173';
const werte = {
  ziel: 'flumserberg',
  datum: '2026-12-12',
  start: 'Zürich',
  aktivitaet: 'ski',
  abo: 'keins',
  alter: '18',
  lernend: 'nein',
  ausruestung: 'mieten',
  essen: 'picknick',
  auto: 'nein',
  personen: '4',
  verkehr: 'zug',
};

async function neuerBrowser() {
  const antwort = await fetch(`${basisUrl}/bergtage`);
  assert.equal(antwort.status, 200);
  const cookie = antwort.headers.get('set-cookie')?.split(';')[0];
  assert.ok(cookie, 'Der Server stellt eine Browser-Kennung aus.');
  return cookie;
}
async function senden(pfad, daten, cookie) {
  return fetch(basisUrl + pfad, {
    method: 'POST',
    redirect: 'manual',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'text/html',
      Origin: basisUrl,
      Cookie: cookie,
    },
    body: new URLSearchParams(daten),
  });
}

test('MongoDB-Workflow, fremder Browser und serverseitige Validierung', async () => {
  const eigen = await neuerBrowser(),
    fremd = await neuerBrowser();
  let id;
  try {
    const ungueltig = await senden(
      '/berechnen?/speichern',
      { ...werte, personen: '0' },
      eigen,
    );
    assert.equal(
      ungueltig.status,
      400,
      'Ungültige Daten werden serverseitig abgewiesen.',
    );
    const speichern = await senden('/berechnen?/speichern', werte, eigen);
    assert.equal(speichern.status, 303);
    const ort = speichern.headers.get('location');
    assert.ok(ort?.startsWith('/bergtage/'));
    id = ort.split('/')[2].split('?')[0];
    const detail = await fetch(`${basisUrl}/bergtage/${id}`, {
      headers: { Cookie: eigen },
    });
    assert.equal(detail.status, 200);
    assert.match(await detail.text(), /164\.00/);
    const fremderAbruf = await fetch(`${basisUrl}/bergtage/${id}`, {
      headers: { Cookie: fremd },
    });
    assert.equal(
      fremderAbruf.status,
      404,
      'Ein fremder Browser erhält den Plan nicht.',
    );
    const fremdeAenderung = await senden(
      `/bergtage/${id}/bearbeiten?/speichern`,
      { ...werte, ausruestung: 'eigene' },
      fremd,
    );
    assert.equal(
      fremdeAenderung.status,
      404,
      'Ein fremder Browser kann nichts ändern.',
    );
    const aendern = await senden(
      `/bergtage/${id}/bearbeiten?/speichern`,
      { ...werte, ausruestung: 'eigene' },
      eigen,
    );
    assert.equal(aendern.status, 303);
    const neu = await fetch(`${basisUrl}/bergtage/${id}`, {
      headers: { Cookie: eigen },
    });
    assert.match(await neu.text(), /96\.00/);
    const ohneBestaetigung = await senden(
      `/bergtage/${id}/loeschen`,
      {},
      eigen,
    );
    assert.equal(ohneBestaetigung.status, 400);
    assert.equal(
      (
        await fetch(`${basisUrl}/bergtage/${id}`, {
          headers: { Cookie: eigen },
        })
      ).status,
      200,
    );
    const loeschen = await senden(
      `/bergtage/${id}/loeschen`,
      { bestaetigt: 'ja' },
      eigen,
    );
    assert.equal(loeschen.status, 303);
    assert.equal(
      (
        await fetch(`${basisUrl}/bergtage/${id}`, {
          headers: { Cookie: eigen },
        })
      ).status,
      404,
    );
  } finally {
    if (id)
      await senden(`/bergtage/${id}/loeschen`, { bestaetigt: 'ja' }, eigen);
  }
});
