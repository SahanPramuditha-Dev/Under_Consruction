// What fits on the notice board of the coffee shop, and what doesn't. The Worker and Sahan's Notes page use the same rules.

/** The same numbers as LONGEST in the site's src/cafe.ts. */
export const LONGEST = { comment: 280, idea: 140, review: 600, name: 40, business: 60, answer: 400, question: 90, choice: 40 };
/** The same question as FIRST in the site's src/cafe.ts. */
export const FIRST = {
  id: 'first', text: 'Which place should open next?',
  choices: [['university', 'University'], ['night-market', 'Night market']].map(([id, words]) => ({ id, words })),
};

/** Text as it is kept: no control or invisible characters, no long gaps, and lines only where they make sense. */
export const tidy = (value) => (typeof value === 'string' ? value.normalize('NFC').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ').replace(/[ \u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim() : '');
const letters = (words) => [...words].length;

const LINK = /https?:|www\.|[\w.+-]+@[\w-]+\.\w|\b[\w-]+\.(?:com|net|org|lk|io|co|ru|cn|xyz|shop|info|biz|online|site|top|link|me|app|dev)\b/i;
/** Seven or more digits together are a phone number or something else nobody should put on a wall. */
const NUMBER = /(?:\p{Nd}[\s().+-]*){7}/u;
/** Says what is wrong with something a visitor wrote, or null. */
export function wrong(words, most, what = 'note') {
  if (letters(words) < 3) return 'Please write a few words first.';
  if (letters(words) > most) return `A ${what} has at most ${most} letters. Could you make it shorter?`;
  if (LINK.test(words)) return 'Notes can’t have web or email addresses in them.';
  if (NUMBER.test(words)) return 'Please leave out phone numbers and other long numbers. Everyone can read the board.';
  return null;
}
export function wrongName(name) {
  if (!name) return 'Please add your first name.';
  if (letters(name) > LONGEST.name || name.includes('\n')) return 'Please write a shorter name.';
  if (LINK.test(name) || NUMBER.test(name) || !/\p{L}/u.test(name)) return 'Please write just your name.';
  return null;
}

/** Places in Sri Lanka. A note that names one may tell where Sahan is, so the email says so. Sahan decides. */
const PLACES = ['Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya', 'Negombo', 'Moratuwa', 'Dehiwala', 'Kelaniya', 'Panadura', 'Homagama', 'Maharagama', 'Nugegoda', 'Kottawa', 'Malabe', 'Kaduwela', 'Wattala', 'Ragama', 'Kadawatha', 'Ja-Ela', 'Seeduwa', 'Katunayake', 'Minuwangoda', 'Kiribathgoda', 'Battaramulla', 'Kotte', 'Chilaw', 'Dambulla', 'Bandarawela', 'Ella', 'Hikkaduwa', 'Bentota', 'Beruwala', 'Avissawella', 'Horana'];
const HINT = new RegExp(`(?<![\\p{L}])(?:${PLACES.join('|')})(?![\\p{L}])|\\b(?:where (?:you|he|sahan) lives?|your (?:house|address|street|town|village)|near (?:your|his) (?:home|house)|same (?:town|village|street))\\b`, 'iu');
/** The words in a note that may tell where Sahan is, or an empty text. */
export const tellsPlace = (words) => words.match(HINT)?.[0] ?? '';
