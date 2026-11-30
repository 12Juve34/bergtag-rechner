import { ladeGebiete } from '#lib/server/db.js';
import { formularAktionen } from '#lib/server/formular.js';
export async function load() {
  try {
    return { gebiete: await ladeGebiete(), dbFehler: false };
  } catch {
    return { gebiete: [], dbFehler: true };
  }
}
export const actions = formularAktionen();
