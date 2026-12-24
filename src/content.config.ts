import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Jedes Feld darf leer bleiben. Dateien mit führendem _ werden nicht geladen.
const text = z.string().nullish();
const betrag = z.number().nonnegative().nullish();
const quelle = (ordner: string) =>
  glob({ pattern: ['**/*.md', '!**/_*.md'], base: `./src/content/${ordner}` });

const seiten = defineCollection({
  loader: quelle('seiten'),
  schema: z.object({
    titel: z.string(),
    beschreibung: text,
    einleitung: text,
    weg: z
      .object({ produktion: text, veroeffentlichung: text, verkauf: text, spende: text })
      .nullish(),
  }),
});

const auflagen = defineCollection({
  loader: quelle('auflagen'),
  schema: ({ image }) =>
    z.object({
      entwurf: z.boolean().default(false),
      titel: text,
      untertitel: text,
      jahr: z.number().int().nullish(),
      cover: image().nullish(),
      coverText: text,
      preis: betrag,
      lieder: z.array(z.string()).nullish(),
      stand: z.enum(['produktion', 'veroeffentlichung', 'verkauf', 'spende']).nullish(),
      einnahmen: betrag,
      ausgaben: betrag,
      spende: betrag,
      empfaenger: text,
      nachweis: text,
    }),
});

const gesellschafter = defineCollection({
  loader: quelle('gesellschafter'),
  schema: z.object({ name: text, aufgabe: text }),
});

export const collections = { seiten, auflagen, gesellschafter };
