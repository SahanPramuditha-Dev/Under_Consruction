export interface Pattern {
  id: string;
  name: string;
  /** The lines to join up, by the constellation codes used in stars.json. */
  lines: string[];
  text: string;
  /** Named stars to point out. */
  stars: string[];
}

/** The star patterns people can choose. Each is easy to find from Sri Lanka at some time of the year. */
export const patterns: Pattern[] = [
  { id: 'pegasus', name: 'Pegasus', lines: ['Peg'], stars: ['Markab', 'Scheat', 'Algenib', 'Alpheratz', 'Enif'], text: 'The winged horse. Look for its body first: four stars in a large, almost empty square.' },
  { id: 'cassiopeia', name: 'Cassiopeia', lines: ['Cas'], stars: ['Schedar', 'Caph', 'Ruchbah'], text: 'The seated queen. Five bright stars make a W, low in the north from here.' },
  { id: 'taurus', name: 'Taurus', lines: ['Tau'], stars: ['Aldebaran', 'Elnath', 'Alcyone'], text: 'The bull. Its orange eye is Aldebaran, and the small cluster on its back is the Pleiades.' },
  { id: 'orion', name: 'Orion', lines: ['Ori'], stars: ['Betelgeuse', 'Rigel', 'Bellatrix', 'Saiph'], text: 'The hunter. Three stars in a row are his belt. Betelgeuse is a red giant at his shoulder, and Rigel is blue-white at his foot.' },
  { id: 'gemini', name: 'Gemini', lines: ['Gem'], stars: ['Castor', 'Pollux', 'Alhena'], text: 'The twins. Castor and Pollux are their heads, side by side.' },
  { id: 'great-dog', name: 'The Great Dog', lines: ['CMa'], stars: ['Sirius', 'Adhara', 'Mirzam', 'Wezen'], text: "Orion's hunting dog. It carries Sirius, the brightest star in the night sky." },
  { id: 'leo', name: 'Leo', lines: ['Leo'], stars: ['Regulus', 'Denebola', 'Algieba'], text: 'The lion. A backwards question mark draws its head and mane, with Regulus at the bottom.' },
  { id: 'great-bear', name: 'The Great Bear', lines: ['UMa'], stars: ['Dubhe', 'Merak', 'Alioth', 'Mizar', 'Alkaid'], text: 'Seven of its stars make the Plough. The two at the end, Merak and Dubhe, point to the North Star.' },
  { id: 'southern-cross', name: 'The Southern Cross', lines: ['Cru'], stars: ['Acrux', 'Mimosa', 'Gacrux'], text: 'The smallest constellation of all, low in the south. Its long arm points towards the south pole of the sky.' },
  { id: 'centaurus', name: 'The Centaur', lines: ['Cen'], stars: ['Rigil Kentaurus', 'Hadar'], text: 'Half man, half horse. Rigil Kentaurus is Alpha Centauri, the nearest star system to our Sun, a little over 4 light years away.' },
  { id: 'virgo', name: 'Virgo', lines: ['Vir'], stars: ['Spica', 'Porrima', 'Vindemiatrix'], text: 'The maiden. Her brightest star, Spica, stands for an ear of wheat in her hand.' },
  { id: 'scorpius', name: 'Scorpius', lines: ['Sco'], stars: ['Antares', 'Shaula', 'Sargas', 'Dschubba'], text: 'The scorpion, and it looks like one. Antares is its red heart, and the tail curls round to the sting.' },
  { id: 'sagittarius', name: 'Sagittarius', lines: ['Sgr'], stars: ['Kaus Australis', 'Nunki'], text: 'The archer. Its brightest stars look like a teapot, and the centre of our galaxy lies just past the spout.' },
  { id: 'eagle', name: 'The Eagle', lines: ['Aql'], stars: ['Altair', 'Tarazed'], text: 'Altair is the bright star at its heart, only about 17 light years away.' },
  { id: 'swan', name: 'The Swan', lines: ['Cyg'], stars: ['Deneb', 'Sadr', 'Albireo'], text: 'It flies along the Milky Way with its wings open. Deneb is its tail and Albireo its beak.' },
];
