/** Coffee run: the queue behind the cup grows with every coffee it picks up. */
const [COLUMNS, ROWS] = [18, 12];
const SIZE = 40;
const BEST = 'coffee-run-best';
type Spot = [x: number, y: number];
const WAYS: Record<string, Spot> = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
const KEYS: Record<string, string> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' };
const FRIENDS = ['#e2685c', '#3f8f8a', '#e8b44c', '#7d6bb8', '#5b9bd5', '#d8779a'];
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const cups = (n: number) => `${n} ${n === 1 ? 'cup' : 'cups'}`;

export function coffeeRun() {
  const canvas = $<HTMLCanvasElement>('run');
  const c = canvas.getContext('2d')!;
  let queue: Spot[] = [];
  let coffee: Spot = [13, 6];
  let way: Spot = [1, 0];
  /** Turns that were asked for between two steps. */
  let turns: Spot[] = [];
  let timer = 0;
  let best = 0;
  try { best = Number(localStorage.getItem(BEST)) || 0; } catch { /* a browser that keeps nothing */ }

  const taken = ([x, y]: Spot, of = queue) => of.some((q) => q[0] === x && q[1] === y);
  const dot = (x: number, y: number, r: number, colour: string) => {
    c.fillStyle = colour;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  };
  const cup = ([x, y]: Spot, big: number) => {
    c.save();
    c.translate((x + 0.5) * SIZE, (y + 0.5) * SIZE);
    c.scale(big, big);
    dot(0, 0, 17, '#f7efe0');
    c.strokeStyle = '#f7efe0';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(16, 0, 6, -1.4, 1.4);
    c.stroke();
    dot(0, 0, 12.5, '#5b3420');
    dot(-3, -3, 4, '#8a5a38');
    c.restore();
  };
  const draw = () => {
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLUMNS; x++) {
      c.fillStyle = (x + y) % 2 ? '#e9d3ac' : '#e2c899';
      c.fillRect(x * SIZE, y * SIZE, SIZE, SIZE);
    }
    cup(coffee, 0.86);
    // The friends in the queue, and whoever leads it
    for (let i = queue.length - 1; i > 0; i--) {
      const [x, y] = queue[i]!;
      dot((x + 0.5) * SIZE, (y + 0.5) * SIZE + 2, 16, 'rgb(70 40 15 / 0.25)');
      dot((x + 0.5) * SIZE, (y + 0.5) * SIZE, 15.5, FRIENDS[i % FRIENDS.length]!);
      dot((x + 0.5) * SIZE, (y + 0.5) * SIZE - 1, 8, '#4a2f22');
    }
    const [x, y] = queue[0] ?? [5, 6];
    const [px, py] = [(x + 0.5) * SIZE, (y + 0.5) * SIZE];
    dot(px, py, 19, '#24324f');
    dot(px, py, 14, '#c98f63');
    for (const s of [-1, 1]) dot(px + way[0] * 6 + way[1] * s * 5, py + way[1] * 6 + way[0] * s * 5, 2.6, '#24180f');
  };
  const score = () => queue.length - 3;
  const tell = () => {
    $('run-score').textContent = cups(Math.max(0, score()));
    $('run-best').textContent = best ? `Best: ${cups(best)}` : '';
  };
  const serve = () => {
    const free: Spot[] = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLUMNS; x++) if (!taken([x, y])) free.push([x, y]);
    coffee = free[Math.floor(Math.random() * free.length)] ?? coffee;
  };
  const stop = () => {
    clearTimeout(timer);
    timer = 0;
  };
  const show = (says: string, button: string) => {
    $('run-says').textContent = says;
    $('run-go').textContent = button;
    $('run-over').hidden = false;
  };
  const end = () => {
    stop();
    const now = score();
    const record = now > best;
    if (record) {
      best = now;
      try { localStorage.setItem(BEST, String(best)); } catch { /* the record lasts until the page closes */ }
    }
    tell();
    show(`${cups(now)}. ${record && now ? 'That’s your best so far.' : 'The queue has gone home.'}`, 'Play again');
    $('run-go').focus({ preventScroll: true });
  };
  const step = () => {
    way = turns.shift() ?? way;
    const head: Spot = [queue[0]![0] + way[0], queue[0]![1] + way[1]];
    const drinks = head[0] === coffee[0] && head[1] === coffee[1];
    // The last one in the queue moves out of the way, unless somebody joins
    if (head[0] < 0 || head[1] < 0 || head[0] >= COLUMNS || head[1] >= ROWS || taken(head, drinks ? queue : queue.slice(0, -1))) return end();
    queue.unshift(head);
    if (drinks) serve();
    else queue.pop();
    tell();
    draw();
    timer = window.setTimeout(step, Math.max(85, 190 - score() * 4));
  };
  const steer = (name: string) => {
    const next = WAYS[name];
    const last = turns.at(-1) ?? way;
    if (!timer || !next || turns.length > 2 || (next[0] === -last[0] && next[1] === -last[1]) || (next[0] === last[0] && next[1] === last[1])) return;
    turns.push(next);
  };
  const start = () => {
    stop();
    queue = [[5, 6], [4, 6], [3, 6]];
    way = [1, 0];
    turns = [];
    coffee = [13, 6];
    $('run-over').hidden = true;
    tell();
    draw();
    canvas.focus({ preventScroll: true });
    timer = window.setTimeout(step, 500);
  };

  $('run-go').addEventListener('click', start);
  document.querySelectorAll<HTMLElement>('.pc-pad [data-way]').forEach((b) => b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    steer(b.dataset.way!);
  }));
  // The buttons also work from the keyboard, where there is no pointer
  document.querySelectorAll<HTMLElement>('.pc-pad [data-way]').forEach((b) => b.addEventListener('click', (e) => e.detail === 0 && steer(b.dataset.way!)));
  $('pc').addEventListener('keydown', (e) => {
    const name = KEYS[e.key];
    if (!name || !timer) return;
    e.preventDefault();
    steer(name);
  });
  let from: Spot | null = null;
  canvas.addEventListener('pointerdown', (e) => (from = [e.clientX, e.clientY]));
  canvas.addEventListener('pointermove', (e) => {
    if (!from) return;
    const [x, y] = [e.clientX - from[0], e.clientY - from[1]];
    if (Math.max(Math.abs(x), Math.abs(y)) < 22) return;
    steer(Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up');
    from = [e.clientX, e.clientY];
  });
  addEventListener('pointerup', () => (from = null));
  document.addEventListener('visibilitychange', () => document.hidden && rest());
  /** The game waits when somebody looks away. */
  function rest() {
    if (!timer) return;
    stop();
    show('The coffee is getting cold.', 'Start again');
  }
  tell();
  draw();
  return { rest };
}
