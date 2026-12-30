/** The coffee shop and its notice board. The words and types that the city, the page and Sahan's desk share. */

export type Kind = 'comment' | 'idea' | 'review';
/** A part of the board someone can go up to. */
export type Section = 'question' | 'comments' | 'ideas' | 'reviews';

export interface Pin { id: string; name: string; words: string; at: number }
export interface Comment extends Pin { answer: string }
export interface Idea extends Pin { votes: number; mark: '' | 'planned' | 'built' }
export interface Review extends Pin { stars: number; business: string; built: string; answer: string }
export interface Question { id: string; text: string; choices: { id: string; words: string; votes: number }[] }
/** Everything that hangs on the board, newest first. */
export interface Board { question: Question; comments: Comment[]; ideas: Idea[]; reviews: Review[] }

/** The same limits as in worker/cafe/rules.js. */
export const LONGEST = { comment: 280, idea: 140, review: 600, name: 40 } as const;

export const SECTIONS: { id: Section; name: string; empty: string }[] = [
  { id: 'question', name: 'A question from Sahan', empty: '' },
  { id: 'comments', name: 'Comments', empty: 'No comments yet. The first one could be yours.' },
  { id: 'ideas', name: 'Ideas', empty: 'No ideas yet. What would you add to the city?' },
  { id: 'reviews', name: 'Reviews', empty: 'No reviews yet. Only people I built something for can write one.' },
];

/** What Sahan asks until a new question is written at the desk. The same as FIRST in worker/cafe/rules.js. */
export const FIRST: Question = {
  id: 'first',
  text: 'Which place should open next?',
  choices: [['university', 'University'], ['night-market', 'Night market']].map(([id, words]) => ({ id: id!, words: words!, votes: 0 })),
};
export const NOTHING: Board = { question: FIRST, comments: [], ideas: [], reviews: [] };

export const MARKS = { planned: 'Planned', built: 'Built' } as const;
export const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);
