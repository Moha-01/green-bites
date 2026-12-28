# Green Bites

Website mit Speisekarte, Öffnungszeiten und Kontakt.

## Starten

Benötigt [Node.js](https://nodejs.org) ab Version 22.23.4.

```sh
npm install
npm run dev
```

Die Website läuft dann unter http://localhost:4321/green-bites/.

## Inhalte ändern

| Was | Wo |
|---|---|
| Adresse, Telefon, Öffnungszeiten, Inhaber | `src/data/business.ts` |
| Gerichte, Preise, Allergene, Zusatzstoffe | `src/data/menu.ts` |
| Fotos der Gerichte | `src/assets/gerichte/` und `src/data/photos.ts` |
| Texte der Startseite | `src/pages/index.astro` |
| Impressum und Datenschutz | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |

Preise stehen in Cent: `1290` bedeutet 12,90 €. Der Test in `tests/unit/menu.test.ts` vergleicht alle Preise mit der gedruckten Karte. Ändert sich ein Preis, muss er auch dort angepasst werden.

Fehlende Angaben sehen im Code so aus und erscheinen auf der Website gelb markiert:

```ts
street: { todo: 'Straße und Hausnummer' },   // Platzhalter
street: 'Musterstraße 1',                    // ausgefüllt
```

## Eigene Fotos einsetzen

Die jetzigen Fotos sind freie Beispielbilder und auf der Website als „Beispielbild“ gekennzeichnet. So ersetzt du eines:

1. Dein Foto unter demselben Namen in `src/assets/gerichte/` speichern, z. B. `saubohnen.jpg`. Am besten quer und mindestens 1200 px breit. Verkleinert und komprimiert wird es automatisch.
2. In `src/data/photos.ts` beim Gericht `example` entfernen und die Bildbeschreibung `alt` anpassen.

Hat ein Gericht dort keinen Eintrag, erscheint der Platzhalter „Foto folgt“. Herkunft und Lizenz der Beispielbilder stehen ebenfalls in dieser Datei.

## Eröffnung

1. Alle Platzhalter in `src/data/business.ts` ausfüllen.
2. In `src/data/menu.ts` bei jedem Gericht die geprüften Allergene und Zusatzstoffe eintragen. `[]` heißt: geprüft, nichts enthalten.
3. Impressum und Datenschutz rechtlich prüfen lassen. Die Texte sind Entwürfe.
4. Zum endgültigen Anbieter umziehen (siehe unten).
5. In `src/data/business.ts` den Wert `status` auf `'open'` stellen. Fehlt noch etwas, bricht `npm run build` ab und listet es auf.

## Vorschau auf GitHub Pages

Jeder Push auf `main` veröffentlicht die Vorschau unter https://moha-01.github.io/green-bites/. Einmalig nötig:

- Das Repository ist öffentlich (im kostenlosen Tarif erforderlich).
- Unter *Settings → Pages* ist als Quelle „GitHub Actions“ gewählt.

GitHub Pages ist nur für die Vorschau gedacht. GitHub [erlaubt den Dienst nicht](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) als kostenloses Hosting für ein Online-Geschäft.

## Umzug auf eine eigene Domain

1. In `astro.config.ts` `SITE` auf die neue Adresse und `BASE` auf `'/'` setzen.
2. In `src/data/business.ts` `searchable` auf `true` stellen, damit Suchmaschinen die Seite aufnehmen dürfen.
3. Im Datenschutz den Abschnitt „Aufruf der Website“ an den neuen Anbieter anpassen.
4. Beim Anbieter als Build-Befehl `npm run build` und als Ordner `dist` angeben, oder den Inhalt von `dist` selbst hochladen.
5. `.github/workflows/deploy.yml` löschen, damit die Vorschau nicht weiter aktualisiert wird.

Die Browsertests erwarten den Unterpfad `/green-bites` und müssen nach dem Umzug angepasst werden.

## Prüfen

```sh
npm run build      # Typprüfung und Build
npm test           # Preise, Öffnungszeiten, Eröffnungs-Sperre
npm run test:e2e   # Seiten, Links, Bilder und Layout im Browser (vorher einmalig: npx playwright install chromium)
```

## Speisekarte als PDF

Die PDF in `assets/` ist absichtlich nicht im Repository. Unter den sichtbaren Preisen enthält sie noch ältere Preise als unsichtbaren Text, den Suchmaschinen und Vorleseprogramme finden würden.
