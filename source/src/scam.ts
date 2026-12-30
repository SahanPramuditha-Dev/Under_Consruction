/**
 * "Would you click it?", at the Signal tower. All names end in .example, which nobody can own, so no real company or website is meant.
 * `mark` is the part of the link that gives it away: the name that really receives the visit.
 */
export interface Round {
  /** How the message looks: who seems to send it, and what they write. */
  from: string;
  says: string;
  link: string;
  mark: string;
  safe: boolean;
  why: string;
}

export const ROUNDS: Round[] = [
  { from: 'Coconut Bank', says: 'Your statement for this month is ready.', link: 'https://www.coconutbank.example/statements', mark: 'coconutbank.example', safe: true, why: 'The last name before the first single slash is the bank’s own. That’s the part to read first.' },
  { from: 'Coconut Bank', says: 'Your account is locked. Confirm within one hour.', link: 'https://coconutbank.example.login-check.example/verify', mark: 'login-check.example', safe: false, why: 'The bank’s name is only decoration at the front. The visit goes to login-check.example.' },
  { from: 'Parcel Post', says: 'A small fee is due before we can deliver.', link: 'https://parce1post.example/pay', mark: 'parce1post.example', safe: false, why: 'Look at the 1. It stands where the letter l should be.' },
  { from: 'Parcel Post', says: 'Your parcel arrives tomorrow. Follow it here.', link: 'https://track.parcelpost.example/7731', mark: 'parcelpost.example', safe: true, why: 'Words in front of the name, such as track, belong to the owner of the name behind them.' },
  { from: 'Coconut Bank', says: 'We noticed a new sign-in. Was it you?', link: 'https://coconutbank.example@signin.example/check', mark: 'signin.example', safe: false, why: 'Everything before an @ is ignored. The visit goes to what stands after it.' },
  { from: 'A friend', says: 'Is this you in the video??', link: 'https://short.example/x7Kq2', mark: 'short.example', safe: false, why: 'A short link hides where it goes, and the message wants you to hurry. Ask your friend another way first.' },
  { from: 'Coconut Bank', says: 'You have won 100,000 points!', link: 'https://coconutbank-rewards.example/claim', mark: 'coconutbank-rewards.example', safe: false, why: 'A dash makes it a different name, and anyone could have registered it.' },
  { from: 'University library', says: 'Your book is due on Friday. Renew it online.', link: 'https://library.university.example/renew?book=218', mark: 'university.example', safe: true, why: 'Long, but honest. What follows the first slash can’t change whose website it is.' },
];
/** What to take home, at the end. */
export const RULES = ['Read the name just before the first single slash.', 'Anyone who hurries you wants you not to look.', 'When you’re not sure, type the address yourself.'];
