/**
 * Calcul des 3 prochains jours de hijama sunna (17, 19, 21 du mois hégirien)
 * sans bibliothèque externe, via l'API standard Intl (calendrier Umm al-Qura + arabe marocain).
 */

const SUNNAH_DAYS = new Set([17, 19, 21]);

const HIJRI_DAY = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  day: "numeric",
});

const HIJRI_MONTH = new Intl.DateTimeFormat("ar-MA-u-ca-islamic-umalqura-nu-latn", {
  month: "long",
});

const GREG = new Intl.DateTimeFormat("ar-MA-u-nu-latn", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export interface SunnahDate {
  /** Date grégorienne YYYY-MM-DD (pour pré-remplissage /booking si souhaité) */
  iso: string;
  /** Ex. « 17 جمادى الآخرة » */
  hijriLabel: string;
  /** Ex. « الجمعة، 27 نونبر » */
  gregorianLabel: string;
}

/**
 * Retourne les 3 prochains jours sunna (17, 19, 21) à partir de `from` (aujourd'hui par défaut).
 */
export function nextSunnahDates(from: Date = new Date()): SunnahDate[] {
  // Partir d'aujourd'hui à midi pour éviter tout décalage de fuseau / changement d'heure
  const cursor = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12, 0, 0);
  const results: SunnahDate[] = [];

  for (let i = 0; i < 120 && results.length < 3; i++) {
    const dayNum = Number(HIJRI_DAY.format(cursor));
    if (SUNNAH_DAYS.has(dayNum)) {
      const monthName = HIJRI_MONTH.format(cursor);
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, "0");
      const d = String(cursor.getDate()).padStart(2, "0");
      results.push({
        iso: `${y}-${m}-${d}`,
        hijriLabel: `${dayNum} ${monthName}`,
        gregorianLabel: GREG.format(cursor),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}
