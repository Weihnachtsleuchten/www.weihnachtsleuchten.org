import { getCollection } from 'astro:content';

export const NAME = 'Weihnachtsleuchten';

// Das Menü erscheint erst, wenn hier Seiten stehen. Vorbereitet sind:
// /auflagen, /spenden, /ueber-uns, /kontakt
export const NAVIGATION: { href: string; text: string }[] = [];

// Vorbereitete Einträge
export const NAVIGATION_SPAETER = [
  { href: '/auflagen', text: 'Auflagen' },
  { href: '/spenden', text: 'Spenden' },
  { href: '/ueber-uns', text: 'Über uns' },
  { href: '/kontakt', text: 'Kontakt' },
];

export const RECHTLICHES = [
  { href: '/impressum', text: 'Impressum' },
  { href: '/datenschutz', text: 'Datenschutz' },
];

// Der Weg jeder Auflage nach § 1 der Vereinbarung
export const WEG = [
  { id: 'produktion', text: 'Produktion' },
  { id: 'veroeffentlichung', text: 'Veröffentlichung' },
  { id: 'verkauf', text: 'Verkauf' },
  { id: 'spende', text: 'Spende' },
] as const;

export const euro = (n: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(n);

// Neueste zuerst; Entwürfe sind nur bei "npm run dev" zu sehen
export async function ladeAuflagen() {
  const alle = await getCollection('auflagen', ({ data }) => import.meta.env.DEV || !data.entwurf);
  return alle.sort((a, b) => (b.data.jahr ?? 9999) - (a.data.jahr ?? 9999));
}
