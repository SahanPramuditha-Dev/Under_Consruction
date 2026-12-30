/**
 * The moments inside the clock of the clock tower, oldest first. Each one is a small stage with a scene from src/city/tower/scenes.ts.
 *
 * Studies and work get their date and one line from the CV here. The rest about them is in the Offices, projects are in the Lab and goals at the Airport. No home town, no exact birthday, no names of other people.
 * Only what Sahan has said themselves, or what is in their CV, goes in here: no made-up moments, and no lines written for them. Without a line, a moment shows its year and title.
 * Scenes that no moment uses yet are ready for when they send more.
 */
export type SceneId = 'night' | 'school' | 'bike' | 'computer' | 'carrier' | 'court' | 'train' | 'coffee' | 'rain' | 'city' | 'next' | 'gears' | 'sewing' | 'campus' | 'shop' | 'office';

export interface Moment {
  id: string;
  scene: SceneId;
  year: number;
  /** 1 to 12. The ring on the clock goes round this number. */
  month?: number;
  title: string;
  text?: string;
  /** What hour it was, from 0 to 24: the light over the city follows it. */
  hour: number;
}

export const MOMENTS: Moment[] = [
  { id: 'born', scene: 'night', year: 2003, title: 'Born', hour: 21 },
  { id: 'court', scene: 'court', year: 2016, title: 'Basketball', text: 'I started playing in Grade 8.', hour: 17.4 },
  { id: 'exams', scene: 'school', year: 2019, title: 'O/L exams', hour: 7.2 },
  { id: 'computer', scene: 'computer', year: 2020, title: 'First computer', text: 'A 7th-generation i5 and a GTX 960.', hour: 19.6 },
  { id: 'a-levels', scene: 'gears', year: 2023, title: 'A/L exams', text: 'Engineering Technology.', hour: 9 },
  { id: 'star', scene: 'sewing', year: 2023, month: 9, title: 'Star Garments', text: 'Industrial Engineering Assistant.', hour: 14 },
  { id: 'university', scene: 'campus', year: 2024, month: 9, title: 'University', text: 'BICT Honours.', hour: 10 },
  { id: 'wybe', scene: 'shop', year: 2024, month: 12, title: 'Wybe Fashion', text: 'E-Commerce Administrator.', hour: 18.6 },
  { id: 'gargantua', scene: 'office', year: 2026, month: 12, title: 'Gargantua Software Solutions', text: 'Software Engineering Intern.', hour: 17 },
];

/** Whether the clock opens on the live site too. Sahan said yes to the moments above on 28 December 2026. */
const APPROVED = true;
export const TOLD = APPROVED || __CITY_PREVIEW__;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** The date above a moment, as far as it is known. */
export const dateOf = (m: Moment) => (m.month ? `${MONTHS[m.month - 1]} ${m.year}` : String(m.year));
