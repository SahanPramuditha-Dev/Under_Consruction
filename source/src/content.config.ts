import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const places = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/places' }),
  schema: z.object({
    name: z.string(),
    area: z.string(),
    order: z.number(),
    /** open: has a room. building: shown with scaffolding. soon: an outside only. */
    status: z.enum(['open', 'building', 'soon']),
    /** Where the plot sits in the city: [left to right, back to front]. */
    position: z.tuple([z.number(), z.number()]),
    /** Which way the front looks, in degrees. 0 faces the viewer, and positive numbers turn it to the right. */
    turn: z.number().default(0),
    /** Included when a visitor presses Next. */
    tour: z.boolean().default(false),
    /** Hidden from the menu, and from the city until it is dark in Sri Lanka. */
    nightOnly: z.boolean().default(false),
    summary: z.string(),
    /** What search results say about the place. Without it they show the summary. */
    search: z.string().optional(),
    /** For a place that opens up to show several rooms. */
    rooms: z.array(z.object({ id: z.string(), name: z.string(), text: z.string() })).default([]),
    /** Photos from src/photos, each named after its frame. `thing` is the object whose card shows it. `focus` is what a frame keeps of a tall photo: 0 is the top, 1 is the bottom. */
    pictures: z.array(z.object({ id: z.string(), thing: z.string(), focus: z.number().min(0).max(1).default(0.5), alt: z.string().default(''), caption: z.string().default('') })).default([]),
    things: z
      .array(
        z.object({
          id: z.string(),
          label: z.string(),
          form: z.enum(['round', 'tall', 'desk', 'frame', 'board', 'machine']),
          text: z.string().default(''),
          /** A project from src/work.ts. Its line, pictures and links are shown. */
          project: z.string().optional(),
          /** The place where the real thing is, for a model of it. */
          at: z.string().optional(),
          /** Numbered points under the text. */
          list: z.array(z.string()).default([]),
          href: z.string().optional(),
          /** For a thing with more than one address, such as a live site and its code. */
          links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
          /** Opens a full-screen view instead of a card, or puts the letter form on it. */
          view: z.enum(['sky', 'screen', 'computer', 'photos', 'letter']).optional(),
          /** The room it is in, for a place with several. Without one it stands outside. */
          room: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { places };
