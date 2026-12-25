import type { Project } from './projects';

/**
 * Formulario único de Google para beta / lista de espera de Google Play.
 *
 * Pasos para activarlo:
 * 1. Crea y publica el formulario en https://docs.google.com/forms
 * 2. Sustituye BETA_FORM_VIEW_URL por la URL pública que termina en /viewform
 * 3. En el formulario: ⋮ → «Obtener enlace prellenado», elige la app y copia entry.XXXXX del campo «Aplicación»
 * 4. Pega ese ID en BETA_FORM_APP_ENTRY_ID (solo la parte entry.…, sin valor)
 * 5. Mantén betaFormAppLabels igual al texto de cada opción del formulario (mayúsculas y tildes incluidas)
 */
export const BETA_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeR8JWmGfClBs8Ph0RH9iUbw538OykGhAKhfIVPtGkZrPVZVg/viewform';

/** Entry del campo «¿Para qué aplicación(s)?» (dropdown o primera casilla del checklist). */
export const BETA_FORM_APP_ENTRY_ID = 'entry.197975026';

/** Etiquetas exactas que deben existir como opciones en Google Forms (slug del sitio → texto en el form). */
export const betaFormAppLabels: Record<string, string> = {
  'anote-domino': 'Anote Domino',
  creatitek: 'Creatitek',
  'leonida-guia': 'Leonida Guia',
  'sobriety-garden': 'Sobriety Garden',
  'pensum-mx': 'Pensum MX',
  'apagones-rd': 'Apagones RD',
  'pelota-do': 'Pelota Do',
  'nomina-rd': 'Nómina RD',
  'prestacion-rd': 'Prestacion RD',
  'examen-rd': 'Examen RD',
  ahorrogrid: 'AhorroGrid',
  saypay: 'SayPay',
  'neon-warden': 'Neon Warden',
};

export function isBetaFormConfigured(): boolean {
  return (
    !BETA_FORM_VIEW_URL.includes('REEMPLAZA') && !BETA_FORM_APP_ENTRY_ID.includes('REEMPLAZA')
  );
}

export function projectNeedsBetaCta(project: Project): boolean {
  return !project.stores.android;
}

/** URL del formulario; si está configurado, prellena la app según la página actual. */
export function getBetaFormUrl(slug: string): string {
  const base = BETA_FORM_VIEW_URL.split('?')[0]!;
  if (!isBetaFormConfigured()) {
    return base;
  }

  const label = betaFormAppLabels[slug];
  const params = new URLSearchParams({ usp: 'pp_url' });
  if (label) {
    params.set(BETA_FORM_APP_ENTRY_ID, label);
  }
  return `${base}?${params.toString()}`;
}