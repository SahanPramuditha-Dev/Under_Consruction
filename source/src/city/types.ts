export type ThingForm = 'round' | 'tall' | 'desk' | 'frame' | 'board' | 'machine';

export interface Thing {
  id: string;
  label: string;
  form: ThingForm;
  /** The room it is in, for a place with several. */
  room?: string;
  /** Opens the sky, the computer's screen, or its photos one by one, instead of a card. A letterbox has a form on its card. */
  view?: 'sky' | 'screen' | 'computer' | 'photos' | 'letter';
}

export interface Place {
  id: string;
  name: string;
  /** Whether visitors can go in. The others are white models. */
  open: boolean;
  scaffold: boolean;
  position: [number, number];
  turn: number;
  order: number;
  tour: boolean;
  nightOnly: boolean;
  things: Thing[];
  /** The boards on the platforms of the station. A click on one follows its link. */
  boards: { id: string; label: string }[];
  /** Photos for frames in its rooms, by file name. */
  pictures: Record<string, { src: string; focus: number; thing: string; alt: string; caption: string }>;
  rooms: { id: string; name: string }[];
  /** Set when public/models holds a Blender model for this place. */
  model?: string;
}
