import { MongoClient } from 'mongodb';
import {
  MONGODB_URI,
  MONGODB_DB,
  MONGODB_USER,
  MONGODB_PASSWORD,
} from '$app/env/private';
import { building } from '$app/env';
import { beispielGebiete } from './katalog.js';

let verbindung;
let katalogBereit;
export async function datenbank() {
  if (building) throw new Error('Datenbank wird beim Build nicht abgefragt.');
  if (!MONGODB_URI) throw new Error('MONGODB_URI fehlt.');
  if (MONGODB_USER && !MONGODB_PASSWORD)
    throw new Error('Datenbankpasswort fehlt.');
  if (!verbindung) {
    const client = new MongoClient(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      maxPoolSize: 5,
      // Separate Zugangsdaten vermeiden Probleme mit Sonderzeichen in der URI.
      ...(MONGODB_USER
        ? {
            auth: { username: MONGODB_USER, password: MONGODB_PASSWORD },
            authSource: 'admin',
          }
        : {}),
    });
    verbindung = client.connect().catch(async (err) => {
      verbindung = undefined;
      await client.close().catch(() => {});
      throw err;
    });
  }
  return (await verbindung).db(MONGODB_DB || 'bergtag-rechner');
}
export async function ladeGebiete() {
  const db = await datenbank();
  if (!katalogBereit) {
    katalogBereit = (async () => {
      // Feste IDs verhindern doppelte Gebiete auch bei parallelen Serverstarts.
      for (const gebiet of beispielGebiete) {
        const { tarife, ...grunddaten } = gebiet;
        await db
          .collection('skigebiete')
          .updateOne(
            { _id: gebiet.id },
            { $setOnInsert: grunddaten, $set: { tarife } },
            { upsert: true },
          );
      }
      await db
        .collection('bergtage')
        .createIndex({ besitzer: 1, geloescht: 1, erstellt: -1 });
    })().catch((err) => {
      katalogBereit = undefined;
      throw err;
    });
  }
  await katalogBereit;
  return (
    await db.collection('skigebiete').find().sort({ name: 1 }).toArray()
  ).map(({ _id, ...rest }) => rest);
}
