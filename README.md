# Website der Weihnachtsleuchten GbR

Astro mit Markdown. Alle Texte stehen in `src/content/`.

```bash
npm install
npm run dev      # Vorschau auf http://localhost:4321
npm run build    # fertige Website in dist/
```

## Stand

Zurzeit gibt es die Startseite mit Kerzen, Name und kurzem Text, dazu Impressum und Datenschutz.
Alles andere liegt bereit, aber stillgelegt: Astro übergeht in `src/pages/` alles, was mit `_` beginnt.

- Unterseite einschalten: den `_` am Anfang des Namens entfernen, z. B. `_spenden.astro` → `spenden.astro`.
- Volle Startseite mit Menü und Abschnitten: `_start-voll.astro` ersetzt `index.astro`.
- Menü: die Einträge in `src/begriffe.ts` von `NAVIGATION_SPAETER` nach `NAVIGATION` übernehmen.

## Wo steht was?

| Datei | Seite |
| --- | --- |
| `src/content/seiten/start.md` | Startseite, auch die vier Sätze unter den Kerzen |
| `src/content/seiten/*.md` | je eine Unterseite |
| `src/content/auflagen/*.md` | je eine CD-Auflage mit Liedern, Stand und Abrechnung |
| `src/content/gesellschafter/*.md` | die beiden Gesellschafter auf „Über uns“ |
| `src/begriffe.ts` | Menü und feste Begriffe |
| `src/styles/global.css` | Farben und Schriften |

Oben zwischen den `---` stehen die Felder, darunter der Fließtext.

## Leere Felder

In der Vorschau erscheinen leere Felder als Schreibzeilen. Auf der fertigen Website fehlen sie ganz.

## Neue Auflage

1. `src/content/auflagen/_vorlage.md` kopieren und umbenennen. Der Dateiname wird zur Adresse.
2. Felder ausfüllen.
3. `entwurf: false` setzen, dann erscheint die Auflage nach dem nächsten Build.

Der Rest in der Abrechnung ist Einnahmen minus Ausgaben minus Spende und wird berechnet.
Die Spendenquittung kommt nach `public/nachweise/`.

## Veröffentlichen

Jeder Merge in `main` geht automatisch online: Die Pipeline `.github/workflows/website.yml` prüft und baut
die Website und lädt sie zu Cloudflare Workers hoch (`wrangler.jsonc`). In Pull Requests prüft sie nur.

Sie braucht zwei Secrets im Repository: `CLOUDFLARE_API_TOKEN` und `CLOUDFLARE_ACCOUNT_ID`.
Läuft das Token ab, muss dort ein neues hinterlegt werden.
