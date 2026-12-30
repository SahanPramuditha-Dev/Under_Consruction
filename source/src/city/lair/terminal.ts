import { IDEAS } from '../../lair';
import { CODE } from '../../spy';
import { cityTime } from '../sky';
import type { Place } from '../types';

/* The computer in the lair. Visitors type, and it answers. Its facts are the ones that are on the site already. */

interface Room {
  places: Place[];
  colours(a: number, b: number): void;
  robot(): void;
  leave(to?: string): void;
  look(at: 'button' | 'drone' | 'ideas' | 'letter' | 'lift'): void;
  /** Whether the way further down is open. */
  lift(): boolean;
  /** Opens it, whatever the satellite has found. */
  open(): void;
}

const LIGHTS: Record<string, [number, number]> = { purple: [0x9a4dff, 0x27d3ff], gold: [0xffa92e, 0xff6a3d], green: [0x2fe08a, 0x9dff5a], pink: [0xff4fa3, 0x8a5bff], blue: [0x2f7bff, 0x3fe0ff], white: [0xcfd6ff, 0xfff0d8] };

/** One line is known only by what it turns into. */
const SEAL = { salt: 'c4a17e73e693b9a52c9634558e6f18bd', is: 'c079ff54469de40e776b6a6c43ca1b7c0eaab16c134e7604eaeea454d255f349' };
async function sealed(line: string) {
  const bytes = Uint8Array.from(SEAL.salt.match(/../g)!, (x) => parseInt(x, 16));
  try {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(line), 'PBKDF2', false, ['deriveBits']);
    const out = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes, iterations: 600_000 }, key, 256);
    return Array.from(new Uint8Array(out), (x) => x.toString(16).padStart(2, '0')).join('') === SEAL.is;
  } catch {
    return false;
  }
}

export function answers(room: Room) {
  const open = room.places.filter((p) => p.open && !p.nightOnly);
  const commands: Record<string, (rest: string) => string | string[]> = {
    help: () => ['whoami    who built this place', 'ideas     what is on the wall', 'map       places you can visit', 'go home   leave for one of them', 'lights    change the colour down here', 'time      the time in Sri Lanka', 'clear     wipe the screen', 'exit      climb out', '', 'A few words work that are not on this list.'],
    whoami: () => ["Sahan Pramuditha. A software engineering intern in the third year of an ICT degree, building this city one place at a time.", 'A full-time role is next. The bigger goal is to be an ethical hacker, the white hat kind.', 'As for you: someone who found the PIN. Well done.'],
    ideas: () => [...IDEAS.map((idea, i) => `${i + 1}. ${idea.title}`), 'They are pinned to the wall on your left.'],
    map: () => [...open.map((p) => p.name), `${room.places.filter((p) => !p.open).length} more are under construction.`],
    go(rest) {
      const to = open.find((p) => rest && (p.id === rest.replace(/ /g, '-') || p.name.toLowerCase().includes(rest)));
      if (!to) return `Go where? Try: go ${open[0]?.name.toLowerCase() ?? 'home'}`;
      setTimeout(() => room.leave(to.id), 700);
      return `On our way to: ${to.name}`;
    },
    lights(rest) {
      const pick = LIGHTS[rest];
      if (!pick) return `lights ${Object.keys(LIGHTS).join(' | ')}`;
      room.colours(...pick);
      return rest === 'purple' ? 'Back to how it was.' : `The lights are ${rest} now.`;
    },
    time: () => `${cityTime().text} in Sri Lanka`,
    exit() {
      setTimeout(() => room.leave(), 500);
      return 'Close the hatch behind you.';
    },
    robot() {
      room.robot();
      return 'Look at the workbench. Quick.';
    },
    coffee: () => ['   ( (', '    ) )', '  ........', '  |      |]', '  \\      /', "   `----'", 'Coffee over tea. Anytime.'],
    sudo: () => 'Nice try. There is only one Sahan.',
    hack: () => 'Only with permission. That is what makes it ethical.',
    abyss: () => 'The submarine is at the pier in the harbour. It takes passengers.',
    launch() {
      setTimeout(() => room.look('button'), 700);
      return 'Not from here. That one has a button of its own.';
    },
    drone() {
      setTimeout(() => room.look('drone'), 700);
      return 'It is in the air already. The desk is on your left.';
    },
    blackbird() {
      setTimeout(() => room.look('lift'), 700);
      return room.lift() ? 'Two levels down there. Mind the fuel on the first floor.' : 'No clearance. The satellite has targets left to find.';
    },
    hello: () => 'Hello. It is quiet down here. Type help if you are lost.',
    ls: () => 'ideas/  robot/  drone/  letter.sealed  launch.button  coffee',
    [CODE]() {
      room.colours(...LIGHTS.green!);
      room.robot();
      setTimeout(() => room.colours(...LIGHTS.purple!), 9000);
      return ['ACCESS GRANTED', '', 'Agent file: you', 'Mission: Operation Night Eye', 'Result: found a lair that is on no map', '', 'You looked for the weak spot, and you told its owner. That is the whole idea of ethical hacking.', 'The satellite is yours. It waits in the Signal tower. Type satellite to go there.'];
    },
    satellite() {
      setTimeout(() => room.leave('signal-tower'), 700);
      return 'Up to the Signal tower.';
    },
    '57': () => 'Yes, that is the ship.',
    '5727': () => 'You are already in.',
    '42': () => 'Correct.',
  };
  const same: Record<string, string> = { hi: 'hello', hey: 'hello', '?': 'help', dir: 'ls', quit: 'exit', leave: 'exit', places: 'map', date: 'time', light: 'lights', rocket: 'launch', button: 'launch', who: 'whoami', submarine: 'abyss', cd: 'go', tea: 'coffee', 'sr-71': 'blackbird', sr71: 'blackbird', lift: 'blackbird', darkstar: 'blackbird' };
  return (line: string): string[] | Promise<string[]> => {
    const [word = '', ...rest] = line.trim().toLowerCase().split(/\s+/);
    const found = commands[Object.hasOwn(same, word) ? same[word]! : word];
    if (!word) return [];
    if (!found || !Object.hasOwn(commands, Object.hasOwn(same, word) ? same[word]! : word)) {
      return sealed([word, ...rest].join(' ')).then((yes) => {
        if (!yes) return [`I don't know "${word.slice(0, 24)}". Type help.`];
        const ready = room.lift();
        setTimeout(() => (ready ? room.look('lift') : room.open()), ready ? 900 : 2200);
        return ready ? ['Welcome back, Sahan. The lift is waiting.'] : ['ACCEPTED', 'Welcome back, Sahan.', 'Level two: power on', '', 'Stand clear of the rack.'];
      });
    }
    return [found(rest.join(' '))].flat();
  };
}
