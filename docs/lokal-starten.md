# Lokal starten und auf Netlify verbinden

Im VS-Code-Terminal zuerst sicherstellen, dass der Ordner `bergtag-rechner` geöffnet ist. Einen laufenden Entwicklungsserver in diesem Terminal zuerst mit Ctrl+C beenden oder ein zweites Terminal öffnen.

1. `npm ci` installiert die im Lockfile festgelegten Pakete reproduzierbar.
2. `.env.example` als `.env` kopieren. Lokal ist `mongodb://127.0.0.1:27017` vorgesehen; MongoDB muss laufen. Alternativ den eigenen Atlas-Zugang verwenden. `.env` ist ignoriert und gehört niemals auf GitHub.
3. `npm run dev` starten und die angezeigte lokale Adresse öffnen.
4. `npm test`, `npm run check` und `npm run build` prüfen Logik, Svelte-Dateien und Veröffentlichung.

## MongoDB und Netlify

Für den bereits verbundenen Netlify-Server muss `MONGODB_URI` auf eine von dort erreichbare Datenbank (z. B. Atlas) zeigen. Die lokale Adresse funktioniert nur auf dem eigenen Computer. In Netlify die Variable als geheimen Serverwert hinterlegen; optional `MONGODB_DB=bergtag-rechner`. Danach neu deployen. Keine URI, Zugangsdaten oder Screenshots davon committen. Ein Datenbanknutzer braucht nur Lese-/Schreibrechte für diese Projektdatenbank.

Die Anwendung erzeugt die Modellgebiete und einen Plan-Index beim ersten Abruf. Ohne Datenbank zeigt sie eine ehrliche Fehlermeldung; sie täuscht keine erfolgreiche Speicherung im lokalen Browser vor.

## Datenschutz und Grenzen

Ohne Login wird eine zufällige Browser-Kennung als HttpOnly-Cookie gespeichert. Datenbankabfragen für Pläne sind immer auf diese Kennung eingeschränkt. Andere Browser sehen die Pläne nicht. Beim Löschen des Cookies geht der Zugriff verloren. Es gibt keine Wiederherstellung über ein Nutzerkonto. Keine sensiblen oder personenbezogenen Angaben erfassen. Gelöschte Pläne werden als gelöscht markiert und aus allen Ansichten ausgeschlossen.

## Bildnachweis

Die Startseite verwendet eine im Projekt erstellte SVG-Bergillustration. Es wurde kein fremdes Foto übernommen. Das Foto im bestehenden Figma-Mockup muss davon unabhängig noch hinsichtlich Quelle und Lizenz geprüft oder ersetzt werden.

## Zugangsdaten getrennt hinterlegen

Alternativ zur vollständigen URI können Benutzer und Passwort separat als `MONGODB_USER` und `MONGODB_PASSWORD` gesetzt werden. Die URI enthält dann nur den Cluster und die Datenbank. Das Passwort wird unverändert an den Treiber übergeben; Sonderzeichen müssen so nicht von Hand URL-kodiert werden. Alle vier Variablen sind ausschliesslich auf dem Server verfügbar. In Netlify das Passwort als geheimen Wert speichern.
