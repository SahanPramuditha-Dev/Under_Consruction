/**
 * The words of the Museum. Facts and where they come from:
 * T. rex: https://www.fieldmuseum.org/blog/sue-t-rex
 * Wright plane: https://airandspace.si.edu/collection-objects/1903-wright-flyer/nasm_A19610048000
 * The first text message: https://www.vodafone.co.uk/newscentre/features/merry-christmas-the-30th-anniversary-of-the-first-text-message/
 * Pictures of the paintings, all marked as public domain:
 *   Mona Lisa: https://commons.wikimedia.org/wiki/File:Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg
 *   Girl with a Pearl Earring: https://commons.wikimedia.org/wiki/File:1665_Girl_with_a_Pearl_Earring.jpg (Mauritshuis, The Hague, which asks for that credit)
 *   The Starry Night: https://commons.wikimedia.org/wiki/File:Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg
 *   The Great Wave: https://commons.wikimedia.org/wiki/File:Tsunami_by_hokusai_19th_century.jpg (The Met, object 45434)
 *   The Night Watch: https://commons.wikimedia.org/wiki/File:The_Night_Watch_-_HD.jpg
 *   The Scream: https://commons.wikimedia.org/wiki/File:Edvard_Munch,_1893,_The_Scream,_oil,_tempera_and_pastel_on_cardboard,_91_x_73_cm,_National_Gallery_of_Norway.jpg
 *   The Kiss: https://commons.wikimedia.org/wiki/File:The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg
 *   Impression, Sunrise: https://commons.wikimedia.org/wiki/File:Monet_-_Impression,_Sunrise.jpg
 *   La Grande Jatte: https://commons.wikimedia.org/wiki/File:A_Sunday_on_La_Grande_Jatte,_Georges_Seurat,_1884.jpg
 *   Wanderer above the Sea of Fog: https://commons.wikimedia.org/wiki/File:Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg
 * Triceratops: https://www.nhm.ac.uk/discover/dino-directory/triceratops.html
 * Elasmosaurus: https://en.wikipedia.org/wiki/Elasmosaurus
 * The Rocket: https://en.wikipedia.org/wiki/Stephenson%27s_Rocket
 * Windmills: https://www.guinnessworldrecords.com/world-records/first-windmills
 * The loom: https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/
 * Colossus: https://en.wikipedia.org/wiki/Colossus_computer
 * The lander: https://airandspace.si.edu/collection-objects/lunar-module-2-apollo
 * David: https://www.vam.ac.uk/articles/the-story-of-michelangelos-david
 * Sri Lankan exhibits: see src/city/museum/lanka.ts
 * All the others are linked in the Museum tab of the plan.
 */
export type EventId = 'foundryx' | 'champs';

export type Level = 'b2' | 'b1' | 'g' | 'l1' | 'l2' | 'l3';

/** Every floor in the lift, from the top down. */
export const LEVELS: { id: Level; button: string; name: string }[] = [
  { id: 'l3', button: '3', name: 'Made in Sri Lanka and Sahan’s gallery' },
  { id: 'l2', button: '2', name: 'Great art' },
  { id: 'l1', button: '1', name: 'Flight and space' },
  { id: 'g', button: 'G', name: 'Lobby and the electric age' },
  { id: 'b1', button: 'B1', name: 'First machines' },
  { id: 'b2', button: 'B2', name: 'Deep time' },
];

export interface Stop {
  id: string;
  floor: Level;
  /** Its short name, on the tag that floats above it. */
  name: string;
  meta: string;
  title: string;
  text: string;
  /** One of the Sri Lankan treasures. There is one on each floor. */
  lotus?: boolean;
  /** What the exhibit does: the button before and while it runs. */
  act?: [start: string, stop: string];
  /** Puts someone 1.7 m tall beside it, or in it. */
  person?: [show: string, hide: string];
  /** Something to type, and what the button for it says. */
  type?: 'code' | 'name';
  /** In Sahan's own words: why it matters to them. Leave it out until they have written it. */
  mine?: string;
  link?: [label: string, place: string];
}

/** The stand by the front door. Give it a new object each month: the model is `month` in src/city/museum/electric.ts. */
const MONTH: Omit<Stop, 'id' | 'floor'> = {
  name: 'Exhibit of the month', meta: 'Exhibit of the month · December', title: 'The first text message',
  text: 'On 3 December 1992 an engineer sent the first text from a computer to a phone like this one. It said “Merry Christmas”.',
  act: ['Send it again', 'Clear the screen'],
};

const EXHIBITS: Stop[] = [
  { id: 'lobby', floor: 'g', name: 'Lobby', meta: 'Ground floor', title: 'Welcome to the Museum', text: 'The T. rex is below you and the Wright plane is above. Drag to look around, or take the tour.', act: ['Three-minute tour', 'Stop the tour'] },
  { id: 'month', floor: 'g', ...MONTH },
  { id: 'telephone', floor: 'g', name: 'Telephone', meta: 'Electric age · 1876', title: 'The telephone', text: 'Alexander Graham Bell’s first words on it were: “Mr. Watson, come here; I want you.”', act: ['Make a call', 'Hang up'] },
  { id: 'bulb', floor: 'g', name: 'Light bulb', meta: 'Electric age · 1879', title: 'The light bulb', text: 'Edison was not the first to make one. After Swan and others, he made it cheap and good enough for every home.', act: ['Switch it on', 'Switch it off'] },
  { id: 'screens', floor: 'g', name: 'First screens', meta: 'Electric age · 1920s to 1980s', title: 'Radios, televisions and home computers', text: 'In sixty years the voice in the living room got a picture, and then a keyboard. Radio came to Ceylon in 1925.', act: ['Switch them all on', 'Switch them off'] },
  { id: 'mouse', floor: 'g', name: 'First mouse', meta: 'Electric age · 1964', title: 'The first computer mouse', text: 'Bill English built it from wood for Douglas Engelbart’s team. This one follows your own mouse or finger.' },
  { id: 'colossus', floor: 'g', name: 'Colossus', meta: 'Hacking corner · February 1944', title: 'Colossus', text: 'A computer built to break Lorenz, a harder cipher than Enigma. It read 5,000 letters a second, and stayed secret for decades.', act: ['Run the tape', 'Stop the tape'] },
  { id: 'enigma', floor: 'g', name: 'Enigma', meta: 'Hacking corner · Broken from 1932', title: 'The Enigma machine', text: 'Polish codebreakers beat it first, then shared their work with Britain and France. Type a word: its wheels are the real ones.', type: 'code' },
  { id: 'creeper', floor: 'g', name: 'Creeper', meta: 'Hacking corner · 1971', title: 'Creeper, the first worm', text: 'An experiment that hopped between computers and printed one line. Reaper was written to hunt it down and delete it.', act: ['Let it loose', 'Start over'] },
  { id: 'morris', floor: 'g', name: 'Morris worm', meta: 'Hacking corner · 2 November 1988', title: 'The Morris worm', text: 'In one day it hit about 6,000 of the 60,000 computers online. University experts sent out the fix the next morning.', act: ['Replay the day', 'Start over'], link: ['Go to the Signal tower', 'signal-tower'] },
  { id: 'hydro', floor: 'g', name: 'Water power', lotus: true, meta: 'Sri Lankan treasure · 1918', title: 'Wimalasurendra’s water power', text: 'Engineer D. J. Wimalasurendra proposed lighting the island with its waterfalls in 1918. The Laxapana scheme was finished in 1950.', act: ['Open the water', 'Close the water'] },
  {
    id: 'rex', floor: 'b2', name: 'T. rex', meta: 'Deep time · About 67 million years ago', title: 'Tyrannosaurus rex',
    text: 'The one called SUE is over 12 metres long and about 4 metres tall at the hip. Of the roughly 380 bones known in a T. rex, 250 were found with it.',
    act: ['Wake it up', 'Let it rest'], person: ['Next to a person', 'Without the person'],
  },
  { id: 'triceratops', floor: 'b2', name: 'Triceratops', meta: 'Deep time · 68 to 66 million years ago', title: 'Triceratops', text: 'Up to 9 metres long. One horn, found in 1997, had been bitten off by a Tyrannosaurus. It had healed, so that animal got away.', act: ['Show the bite', 'Hide the bite'], person: ['Next to a person', 'Without the person'] },
  { id: 'asteroid', floor: 'b2', name: 'The asteroid', meta: 'Deep time · 66 million years ago', title: 'The asteroid', text: 'A rock 10 to 15 km wide hit the Earth, and about 75% of all animals died out.', act: ['Replay the impact', 'Stop'] },
  { id: 'ammonite', floor: 'b2', name: 'Ammonite', meta: 'Deep time · Died out 66 million years ago', title: 'Ammonite', text: 'A sea animal that lived in the last part of its shell and walled off the rest. It died out together with the dinosaurs.', act: ['Open the shell', 'Close the shell'] },
  { id: 'elasmosaurus', floor: 'b2', name: 'Elasmosaurus', meta: 'Deep time · About 80 million years ago', title: 'Elasmosaurus', text: 'A sea reptile with 72 bones in its neck. In 1869 the scientist who named it drew it with the head on the end of the tail.', act: ['Let it swim', 'Hold it still'] },
  { id: 'dig', floor: 'b2', name: 'Dig pit', meta: 'Deep time · Try it yourself', title: 'The dig pit', text: 'Something is buried here. Drag over the sand to brush it away, slowly, as a real digger would.', act: ['Brush it for me', 'Bury it again'] },
  { id: 'tools', floor: 'b2', name: 'Stone tools', lotus: true, meta: 'Sri Lankan treasure · Up to about 48,000 years old', title: 'Tools from Fa-Hien Lena', text: 'Rainforest hunters made these tiny quartz blades in a cave in Sri Lanka. They are shown larger than they are.', act: ['Lift them up', 'Put them back'] },
  { id: 'watt', floor: 'b1', name: 'Steam engine', meta: 'First machines · Patented 1769', title: 'Watt’s steam engine', text: 'James Watt cooled the steam in a tank of its own. That saved about two thirds of the coal, and engines began to power factories.', act: ['Let the steam in', 'Stop the engine'] },
  { id: 'windmill', floor: 'b1', name: 'Windmill', meta: 'First machines · 12th century', title: 'The windmill', text: 'Mills turned in the wind in Iran by the 900s. European ones like this stood on a single post, so the whole house could turn to the wind.', act: ['Let the wind blow', 'Stop the sails'] },
  { id: 'rocket', floor: 'b1', name: 'The Rocket', meta: 'First machines · 1829', title: 'Stephenson’s Rocket', text: 'It won a contest between steam engines in 1829 and reached about 48 km/h. Life-size, but the real chimney was too tall for this room.', act: ['Set off', 'Put on the brake'] },
  { id: 'loom', floor: 'b1', name: 'Punched-card loom', meta: 'First machines · Shown in 1801', title: 'The Jacquard loom', text: 'Holes in a chain of cards choose which threads rise. Charles Babbage planned to use such cards in his computer.', act: ['Start weaving', 'Stop the loom'] },
  { id: 'bisokotuwa', floor: 'b1', name: 'Bisokotuwa', lotus: true, meta: 'Sri Lankan treasure · Over 2,000 years old', title: 'Bisokotuwa', text: 'A stone well in the bank of a great reservoir. It calmed the water on its way to the fields, and is often called the first valve pit.', act: ['Lift the gate', 'Lower the gate'] },
  { id: 'antikythera', floor: 'b1', name: 'Antikythera', meta: 'First machines · About 205 to 60 BCE', title: 'The Antikythera mechanism', text: 'Greek gears that worked out where the Sun, Moon and planets would be. Divers found it in a shipwreck.', act: ['Turn the handle', 'Let go'] },
  { id: 'press', floor: 'b1', name: 'Printing press', meta: 'First machines · About 1450', title: 'The printing press', text: 'Gutenberg’s press printed about 180 Bibles in Mainz. Korea had already printed with metal type by 1377.', act: ['Pull the bar', 'Clear the press'] },
  {
    id: 'flyer', floor: 'l1', name: 'Wright plane', meta: 'Flight and space · 17 December 1903', title: 'The Wright brothers’ plane',
    text: 'Its first flight lasted 12 seconds and covered 36 metres. The longest that day was 59 seconds. The pilot lay flat on the lower wing.',
    act: ['Start the engine', 'Stop the engine'], person: ['Show the pilot', 'Without the pilot'],
  },
  { id: 'planets', floor: 'l1', name: 'Planets', meta: 'Flight and space · Our neighbours', title: 'The eight planets', text: 'Jupiter spins fastest. Venus is the slowest, and turns the other way. The sizes and distances are not to scale.', act: ['Make them spin', 'Slow them down'] },
  { id: 'voyager', floor: 'l1', name: 'Voyager 1', meta: 'Flight and space · Launched 5 September 1977', title: 'Voyager 1', text: 'It reached the space between the stars in 2012, and carries a gold record with sounds of the Earth.', act: ['Spin the record', 'Stop the record'] },
  { id: 'raavana', floor: 'l1', name: 'Raavana 1', lotus: true, meta: 'Sri Lankan treasure · June 2019', title: 'Raavana 1', text: 'Sri Lanka’s first satellite weighed about 1 kg and was released from the space station. It is shown three times as large.', act: ['Unfold its aerials', 'Fold them again'] },
  { id: 'moon', floor: 'l1', name: 'On the Moon', meta: 'Flight and space · 1969 to 1972', title: 'A piece of the Moon', text: 'Six of these landers took twelve people down. It never had to fly through air, so it could look like this.', act: ['Take a moon walk', 'Stand still'] },
  { id: 'sputnik', floor: 'l1', name: 'Sputnik 1', meta: 'Flight and space · 4 October 1957', title: 'Sputnik 1', text: 'The first satellite was only 58 cm wide. It went round the Earth every 96 minutes, beeping.', act: ['Hear it beep', 'Switch it off'] },
  { id: 'apollo', floor: 'l1', name: 'Apollo 11', meta: 'Flight and space · July 1969', title: 'The Apollo 11 capsule', text: 'The only part of the spacecraft that came back from the Moon, with three people inside.', act: ['Open the hatch', 'Close the hatch'], person: ['Next to a person', 'Without the person'] },
  { id: 'mona', floor: 'l2', name: 'Mona Lisa', meta: 'Leonardo da Vinci · About 1503 to 1519 · Louvre, Paris', title: 'Mona Lisa', text: 'The real one is only 79 by 53 cm, painted on wood. Its theft in 1911 helped to make it so famous.', act: ['Steal it, as in 1911', 'Bring it back'] },
  { id: 'wave', floor: 'l2', name: 'The Great Wave', meta: 'Katsushika Hokusai · About 1830 to 1832 · The Met, New York', title: 'The Great Wave', text: 'A print from carved wood blocks, one of a series with views of Mount Fuji. Look for the mountain.', act: ['Let the sea roll', 'Calm the sea'] },
  { id: 'scream', floor: 'l2', name: 'The Scream', meta: 'Edvard Munch · 1893 · National Museum of Norway, Oslo', title: 'The Scream', text: 'Munch felt a scream passing through nature. The figure may be covering its ears. He made four versions.', act: ['Let the sky scream', 'Quiet, please'] },
  { id: 'kiss', floor: 'l2', name: 'The Kiss', meta: 'Gustav Klimt · 1907 to 1908 · Belvedere, Vienna', title: 'The Kiss', text: 'Klimt used real gold, silver and platinum leaf. The museum bought it before he had finished it.', act: ['Move the light', 'Leave the light'] },
  { id: 'sigiriya', floor: 'l2', name: 'Sigiriya', lotus: true, meta: 'Sri Lankan treasure · 5th century', title: 'The Sigiriya frescoes', text: 'Painted high on the rock for King Kashyapa. Twenty-two of the figures survive. This wall is our own drawing of them.', act: ['Walk with the lamp', 'Light the wall'] },
  { id: 'sunrise', floor: 'l2', name: 'Sunrise', meta: 'Claude Monet · 1872 · Musée Marmottan Monet, Paris', title: 'Impression, Sunrise', text: 'It gave Impressionism its name. Take the colours away and the sun is gone: it is only as bright as the sky.', act: ['Take the colours away', 'Bring them back'] },
  { id: 'victory', floor: 'l2', name: 'Winged Victory', meta: 'Unknown sculptor · About 190 BC · Louvre, Paris', title: 'The Winged Victory of Samothrace', text: 'Found in pieces in 1863. She lands on the bow of a ship. Her right wing is a mirror copy of the left one.', act: ['Bring in the wind', 'Calm the wind'] },
  { id: 'david', floor: 'l2', name: 'David', meta: 'Michelangelo · 1501 to 1504 · Florence', title: 'David', text: 'Two sculptors had already given up on this block of marble. The leaf is from a London copy, for Queen Victoria’s visits.', act: ['Turn him round', 'Turn him back'], person: ['Next to a person', 'Without the person'] },
  { id: 'nefertiti', floor: 'l2', name: 'Nefertiti', meta: 'Thutmose · About 1345 BC · Neues Museum, Berlin', title: 'Queen Nefertiti', text: 'Found in a sculptor’s workshop in Egypt in 1912. One eye was never found, or perhaps never put in.', act: ['Turn her round', 'Turn her back'] },
  { id: 'jatte', floor: 'l2', name: 'La Grande Jatte', meta: 'Georges Seurat · 1884 to 1886 · Art Institute of Chicago', title: 'A Sunday on La Grande Jatte', text: 'Seurat put small dots of pure colour side by side, and let your eyes do the mixing.', act: ['Show the dots', 'Step back again'] },
  { id: 'starry', floor: 'l2', name: 'Starry Night', meta: 'Vincent van Gogh · June 1889 · MoMA, New York', title: 'The Starry Night', text: 'Van Gogh painted it from the view at his asylum window, but added a village that could not be seen from there.', act: ['Let the sky move', 'Hold it still'] },
  { id: 'night', floor: 'l2', name: 'The Night Watch', meta: 'Rembrandt · 1642 · Rijksmuseum, Amsterdam', title: 'The Night Watch', text: 'It is not night at all. Old varnish had turned it dark, until it was cleaned in the 1940s.', act: ['Clean the varnish', 'Put it back'] },
  { id: 'wanderer', floor: 'l2', name: 'The Wanderer', meta: 'Caspar David Friedrich · About 1818 · Hamburger Kunsthalle', title: 'Wanderer above the Sea of Fog', text: 'This view does not exist. Friedrich put it together from sketches of several places.', act: ['Let the fog drift', 'Hold it still'] },
  { id: 'pearl', floor: 'l2', name: 'Pearl Earring', meta: 'Johannes Vermeer · About 1665 · Mauritshuis, The Hague', title: 'Girl with a Pearl Earring', text: 'She is nobody in particular: it is a study of a type of person. The pearl is probably an imitation.', act: ['Move the light', 'Leave the light'] },
  { id: 'moonstone', floor: 'l3', name: 'Moonstone', lotus: true, meta: 'Sri Lankan treasure · Anuradhapura', title: 'Sandakada pahana, the moonstone', text: 'The first step into a temple. From the outside in: flames, four animals, a creeper, geese, and a lotus.', act: ['Light each ring', 'Lights off'] },
  { id: 'mask', floor: 'l3', name: 'Cobra mask', meta: 'Made in Sri Lanka · Carved wood', title: 'The Naga Raksha mask', text: 'A demon with a crown of cobras, from masked dances. It is carved from light kadura wood and painted by hand.', act: ['Let it dance', 'Hold it still'] },
  { id: 'oruwa', floor: 'l3', name: 'Oruwa', meta: 'Made in Sri Lanka · Over 2,000 years of sailing', title: 'Oruwa, the outrigger boat', text: 'Planks sewn to a hollowed log with coconut rope, and no iron nails. The float on the side keeps it upright.', act: ['Raise the wind', 'Calm the wind'] },
  { id: 'stupa', floor: 'l3', name: 'Jetavanaramaya', meta: 'Made in Sri Lanka · 3rd century', title: 'Jetavanaramaya', text: 'About 93 million bricks and 122 metres tall when new. Only two pyramids were taller. The model is one fortieth of its size.', act: ['Compare the pyramids', 'Hide the pyramids'] },
];

/** Behind the bookcase in Basement 1. It opens for those who have a stamp from every floor. */
export const WORKSHOP: Stop = { id: 'workshop', floor: 'b1', name: 'Workshop', meta: 'Hidden room', title: 'You found the workshop', text: 'This is where the Museum was made. Write your name for a certificate.', type: 'name' };

/** The stops of the three-minute tour, and how many seconds it stays at each. */
export const TOUR: [id: string, seconds: number][] = [['rex', 20], ['watt', 18], ['enigma', 20], ['flyer', 18], ['mona', 18]];

/** What hangs in Sahan's gallery. A photo in which other people can be recognised needs their yes first. `z` is the place on the wall, `w` and `h` are in metres. */
export interface Hung {
  event: EventId;
  picture: 'foundryx-badge' | 'sign';
  label: [name: string, when: string];
  z: number;
  w: number;
  h: number;
}
export const EVENTS: Hung[] = [
  { event: 'foundryx', picture: 'foundryx-badge', label: ['Microsoft FoundryX Sri Lanka', '29 August 2026'], z: -3, w: 1.62, h: 2.336 },
  { event: 'champs', picture: 'sign', label: ['At Microsoft Sri Lanka', 'MS Champs Month'], z: 2.6, w: 3.12, h: 2.34 },
];

const GALLERY: Stop[] = [
  { id: 'foundryx', floor: 'l3', name: 'FoundryX', meta: 'Sahan’s gallery · 29 August 2026', title: 'Microsoft FoundryX Sri Lanka', text: 'I went to a day of talks about Microsoft Foundry, AI and the cloud.' },
  { id: 'champs', floor: 'l3', name: 'MS Champs', meta: 'Sahan’s gallery · September', title: 'MS Champs Month', text: 'I joined a deep dive into building CI/CD pipelines with GitHub Actions: how code gets tested and shipped by itself.' },
  { id: 'olabook', floor: 'l3', name: 'Palm leaf book', meta: 'Made in Sri Lanka · Before paper', title: 'The palm leaf book', text: 'Letters are scratched into the leaf with a metal pen, then rubbed with ink. One such copy of the Mahavamsa is on a UNESCO list.', act: ['Watch it written', 'Skip to the end'] },
];
export const STOPS: Stop[] = [...EXHIBITS, ...GALLERY];
