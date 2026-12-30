import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { airportRadar, RADAR, SOCK, windsockCloth, RUNWAY } from './airport';
import { sentinelSigns } from './sentinel';
import { buildFleet, type Fleet, type PlaneName } from './fleet';
import { panes } from './panes';
import { Sky, type Weather } from './weather';
import { SUB } from './harbour';
import { buildPort, RISE, type Port } from './port';
import { colours, drawing, finishes, massingFor, movingFor, painted, plotOf, reachOf, signsFor } from './buildings';
import { buildHatch, HATCH_VIEW, type Hatch } from './hatch';
import { BEAT, LAUNCH } from './countdown';
import { buildLaunch, buildStars, heightAt, TOWER_DEEP, type Launch, type Stars } from './launch';
import { heightAt as groundAt } from './ground';
import { buildSignal, DOOR, SIGNAL_VIEW, type Signal } from './signal';
import { buildFront, CINEMA_VIEW, type Front } from './cinema/front';
import { buildCourt, type Court } from './court/court';
import { COURT_VIEW, RIM } from './court/outside';
import { buildDaily, DAILY_VIEW, type Daily, type DailyHit } from './daily/front';
import { type Drink, type Heard, RECIPES, shots } from './cafe/drinks';
import { buildCafe, CAFE_VIEW, type Cafe, type CafeHit, type CafeThing } from './cafe/front';
import { DOOR as CAFE_DOOR } from './cafe/plan';
import type { RecordId } from './cafe/tunes';
import { CHAIR, EYES, type Mark, route, type Stop, walk } from './cafe/walk';
import type { Board, Section } from '../cafe';
import { buildShop, INSIDE, SHOP_VIEW, WAY_IN, type Panel, type Shop, type ShopHit } from './shop/front';
import { buildDelivery, type Delivery, type DeliveryCues } from './delivery';
import type { Plane } from '../blackbird';
import type { buildRunway } from './blackbird/runway';
import { buildBus, BUS_MIDDLE, type Bus } from './bus';
import { buildCar, type DreamCar } from './car';
import { ringRoad } from './road';
import { buildTrain } from './train';
import { BOARDS_VIEW, buildPlatforms, type Platforms, STATION_VIEW } from './platforms';
import { buildOutside } from './crowd/figures';
import { buildFirms, FLOORS_VIEW, OFFICES_VIEW } from './firms';
import { STOPS } from './stops';
import { buildLand, type Land } from './land';
import { detail, inPieces, later, one, sharpest, type Pieces, LIGHT, Massing } from './massing';
import { buildRoom, isSolid, ROOM_SIZE, type Room } from './room';
import { cityTime, hourFor, isDark, lightAt, type Light, type TimeMode } from './sky';
import type { Sound } from './sound';
import { buildChristmas, type Christmas } from './christmas';
import { isChristmas } from './season';
import { CLOCK, towerBell, towerDial, towerHand, towerRing } from './clocktower';
import { buildYears, dialPart, type Years } from './tower/years';
import type { Moment } from '../tower';
import { buildLanterns, buildSunrise } from './lanterns';
import { buildFireworks, cues, SKY_VIEW, type Cues, type Fireworks } from './show';
import { buildSkywriting, inLines, type SkyWriting } from './skywriting';
import { buildTale, envelope, type Tale, type TaleCues } from './tale';
import { buildNight, underLamps, type Night } from './night';
import { finished } from './surfaces';
import type { Sign } from './home';
import type { Guest, World } from './guest';
import type { Place } from './types';
import { LISTINGS, type Listings } from '../cinema';


const GOLD = new THREE.Color(0xd9b776);
const CENTRE = new THREE.Vector3(5, 0, 2);
const UP = new THREE.Vector3(0, 1, 0);
/** The close look at the car starts at its front corner, this far round from its nose. This side is over the road, where no tree or bus stop is in the way. */
const CAR_SIDE = -0.6;
const FLIGHT = 2600;
/** Height in pixels kept clear of names at the top of the screen. */
const HEADER = 52;
/** Field of view in degrees. Rooms use a wider one, so it feels like standing inside. */
const LENS = 32;
const ROOM_LENS = 48;
/** The night behind the rocket and its star. */
/** The way down the hatch: from `above` it falls with `pull` until `stop`, in the hatch's own measures. The lair takes over at `over`. */
const WAY_DOWN = { above: 5.2, stop: 1.5, pull: 2.4, start: 3.1, over: 4.3, long: 4.87 } as const;
const LAUNCH_SKY = new THREE.Color(0x101c40);
/** How fast people walk between rooms, in metres a second. Faster than life, so nobody waits. */
const PACE = 2.7;
/** The top of the railway's rails, where the train's wheels stand. */
const RAIL_TOP = 0.17;
/** How high the buildings stand. */
const GROUND = 0.12;
/** Where a place's floor is. Only the Signal tower stands on a hill. */
const baseOf = (place: Place) => groundAt(...place.position) + GROUND;
/** Length of the line between a building and its name, in pixels. */
const STEM = 14;
/** Sets off and arrives gently, without a rush in the middle. */
const ease = (t: number) => t ** 3 * (t * (t * 6 - 15) + 10);

interface Tag {
  el: HTMLElement;
  at: THREE.Vector3;
  /** Size on screen, measured once. */
  box?: { w: number; h: number };
}

interface Building {
  place: Place;
  group: THREE.Group;
  body: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
  hit: THREE.Mesh;
  height: number;
  /** When this building's windows switch on during the opening shot, 0 to 1. */
  delay: number;
  room?: Room;
  /** How far open it is, 0 to 1. */
  opened?: number;
  /** The front of a building that people walk into. The door hangs on one of the other parts. */
  moving: { object: THREE.Group; swing: number; door: boolean; room?: string }[];
}

/** Where the camera is and which way it faces, along a walk. Angles are in radians. */
interface Step {
  at: THREE.Vector3;
  turn: number;
  tilt: number;
}

/** From one angle towards another, the short way round. */
const turnTo = (from: number, to: number, k: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k;

/** Where the words "Go in" float, in front of a building. */
const ENTRANCES: Record<string, [number, number, number]> = { museum: [0, 3.1, 6.4], cinema: [0, 3.3, 5.2], 'coffee-shop': [4.9, 3.1, -0.6] };

export interface CityOptions {
  canvas: HTMLCanvasElement;
  labels: HTMLElement;
  /** Holds the buttons for the things in a room. */
  things: HTMLElement;
  places: Place[];
  /** What is on the shelf of the shop. */
  goods: { products: { id: string; name: string }[]; steps: string[]; always: string[] };
  /** What the clock tower shows, oldest first. */
  moments: Moment[];
  sound: Sound;
  reducedMotion: boolean;
  onPlace(id: string): void;
  /** `picture` is the photo that was clicked, if it was one. */
  onThing(id: string | null, picture?: string): void;
  /** A sideways swipe while looking at a photo: 1 for the next one, -1 for the one before. */
  onSwipe(step: 1 | -1): void;
  onRoom(id: string): void;
  /** The second click on a building without rooms of its own: into it, or on with what there is to do there. */
  onEnter(id: string): void;
  /** The part of the screen the opened thing takes up, so its card can sit beside it. */
  onAnchor(box: { left: number; right: number; top: number; bottom: number }): void;
  /** Something in a room asked for day or night. */
  onChangeTime(mode: TimeMode): void;
  onTime(info: { text: string; dark: boolean; live: boolean }): void;
  onArrive(): void;
  /** Someone clicked Santa. */
  onSanta(): void;
  /** Someone clicked the crib. */
  onCrib(): void;
  onGift(): void;
  /** Someone clicked the terminal or the control tower of the airport, or there is news about a flight. `said` is the news, or what the tower tells the pilot. */
  onAirport(what: 'board' | 'tower' | 'call', said?: string): void;
  /** Someone clicked something at the cinema: one of its films, the boards over the entrance, the ticket window or the cabinet. */
  onCinema(what: { film: string } | 'boards' | 'booth' | 'shelf'): void;
  /** Someone clicked the dish of the Signal tower. */
  onSignal(): void;
  /** Someone clicked the shop: its door, the sign beside it, or inside a product or the bell. Null for a click beside them. */
  onShop(what: ShopHit | null): void;
  /** Where the big screen in the shop is in the window while someone stands before it, or null. */
  onShopScreen(at: { x: number; y: number; w: number } | null): void;
  /** Someone clicked the coffee shop: its door, or inside the coffee machine, the notice board or a part of it. Null for a click beside them. */
  onCafe(what: CafeHit | null): void;
  /** Someone clicked the clock of the clock tower. */
  onClock(): void;
  /** A board at the station. */
  onBoard(id: string): void;
  /** The clock tower shows this moment now. */
  onMoment(index: number): void;
  /** Someone clicked the basketball court while they stood beside it. */
  onCourt(): void;
  /** Someone clicked the newspaper office: its press, the new front page or the building. */
  onDaily(what: DailyHit): void;
  /** Someone clicked the submarine at the pier. */
  onSubmarine(): void;
  /** Someone clicked the bus. */
  onBus(): void;
  /** The bus with the visitor on it left a stop or got to one, or null when they are off it. */
  onRide(now: { place: string; standing: boolean } | null): void;
  /** Someone clicked the car. */
  onCar(): void;
  /** Someone went close to the city by themselves, or came back from there. */
  onNear(near: boolean): void;
  /** The camera went away from the car. */
  onLeaveCar(): void;
}

/** Space kept for words, in CSS pixels, so buildings stay centred in what is left. */
export interface Inset {
  left: number;
  right: number;
  bottom: number;
}
/** The sky behind white smoke by day. */
const SMOKE_SKY = new THREE.Color(0x3a86bd);

/** How far in front of the eyes the spot is that a turning head goes round. */
const HEAD = 0.14;
const DOOR_X = 4.5;
/** How much of the wall is in sight with the TV. */
const TV_ROOM = [1.38, 1.12] as const;

export class City {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(LENS, 1, 0.5, 700);
  private controls: OrbitControls;
  private sun = new THREE.DirectionalLight();
  private fill = new THREE.HemisphereLight();
  private buildings = new Map<string, Building>();
  private labels = new Map<string, Tag & { main: boolean }>();
  private thingLabels: (Tag & { id: string })[] = [];
  private focused: string | null = null;
  /** The photo someone walked up to. */
  private picture: string | null = null;
  private roomIn: string | null = null;
  /** Counts trips through the front door, so a new choice stops the one before. */
  private trip = 0;
  /** Set while the walk in ends and the room takes over. */
  private justIn = false;
  /** The field of view the camera is on its way to. */
  private lens = LENS;
  /** The latest movement someone set off, so a second click replaces the first. */
  private opening = false;
  private moving: ((seconds: number) => boolean) | null = null;
  private raycaster = new THREE.Raycaster();
  private movers: ((seconds: number) => void)[] = [];
  private hands: { hour: THREE.Object3D; minute: THREE.Object3D }[] = [];
  private night!: Night;
  private christmas: Christmas | null = null;
  private mode: TimeMode = 'live';
  private hour = hourFor('live');
  private glow = 0;
  private open: Building | null = null;
  private hovered: string | null = null;
  private inset: Inset = { left: 0, right: 0, bottom: 0 };
  private insetFrom: Inset = { left: 0, right: 0, bottom: 0 };
  private insetTo: Inset = { left: 0, right: 0, bottom: 0 };
  private flight: { start: number; ms: number; from: THREE.Vector3; to: THREE.Vector3; targetFrom: THREE.Vector3; targetTo: THREE.Vector3; lift: number; aside?: number; soft: boolean; lens: number; lensTo: number; /** Another way for the lens than straight from one to the other. */ zoom?: (s: number) => number; walk?: (t: number) => Step; film?: (seconds: number) => void; cut?: () => void; settle?: boolean; done?: () => void } | null = null;
  private tweens = new Set<(now: number) => boolean>();
  private intro = 1;
  private lastFrame = 0;
  private lastMinute = '';
  private size = { w: 1, h: 1 };

  constructor(private o: CityOptions) {
    this.renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(sharpest());
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    // Buildings stand still, so shadows are only redrawn when the light changes.
    this.renderer.shadowMap.autoUpdate = false;

    this.scene.background = new THREE.Color();
    this.scene.fog = new THREE.Fog(0xffffff, 170, 420);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(2048);
    Object.assign(this.sun.shadow.camera, { left: -90, right: 90, top: 84, bottom: -84, near: 1, far: 300 });
    this.sun.shadow.normalBias = 0.3;
    this.sun.target.position.copy(CENTRE);
    this.scene.add(this.sun, this.sun.target, this.fill);

    // Before the camera's own listeners, so the hands of the clock can keep a drag for themselves
    this.holdClock();
    this.controls = new OrbitControls(this.camera, o.canvas);
    this.controls.enableDamping = !o.reducedMotion;
    this.controls.dampingFactor = 0.07;
    this.controls.screenSpacePanning = false;
    this.controls.minPolarAngle = 0.45;
    this.controls.maxPolarAngle = 1.22;
    this.controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE };
    this.controls.zoomSpeed = 0.7;

    void document.fonts.ready.then(() => this.labels.forEach((l) => delete l.box));
  }

  /** Builds the city, one part at a time. `breathe` is asked after each part, and can let the page draw something else first. */
  async build(breathe: () => Promise<void> | void = () => {}) {
    const { o } = this;
    const step = <T>(work: Pieces<T>) => inPieces(work, breathe);
    const land = await step(buildLand(o.places));
    this.scene.add(land.group);
    await step(one(() => this.buildTraffic(land)));
    for (const [i, p] of o.places.entries()) await step(this.addBuilding(p, i));
    this.christmas = await step(buildChristmas(o.places, (id) => this.buildings.get(id)!.height + GROUND));
    if (this.christmas) {
      this.scene.add(this.christmas.group);
      this.movers.push(this.christmas.move);
      this.movers.push((s) => this.jingle(s));
    }
    this.night = await step(one(() => buildNight(o.places, land, this.christmas)));
    this.scene.add(this.night.group);
    this.movers.push(this.night.move);
    const paint = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 })), 0, 0.2);
    const visitors = await step(one(() => buildOutside(o.places, land, [paint, paint], finishes.airport!, () => this.wake())));
    this.scene.add(visitors.group);
    this.moveVisitors = (s) => {
      // Films of the city, such as the opening, keep the picture they were made with
      visitors.group.visible = this.intro >= 1 && !this.showing && !this.clockTurned;
      if (visitors.move(s, this.glow, this.o.reducedMotion)) this.wake();
    };
    this.scene.add(this.weather.group);
    this.movers.push((s) => this.weather.move(s, this.camera.position, this.controls.target, this.glow, this.intro < 1 || this.indoors || this.showing ? 0 : 1));
    this.buildClock();
    this.listen();
    this.resize();
    this.applyLight();

    const home = this.overview();
    this.camera.position.copy(home);
    this.controls.target.copy(this.middle);
    this.controls.update();
    requestAnimationFrame(this.frame);
    // The detailed house is made ready while nothing else is going on, so the first visit starts at once.
    const ready = () => {
      if (this.still || this.flight) return void setTimeout(ready, 1200);
      // One place at a time, so the picture never stops for long
      const next = [...this.buildings.values()].find((b) => b.place.open && b.place.things.length && finishes[b.place.id] && !b.room);
      if (!next) return;
      const { group } = this.furnish(next);
      group.visible = true;
      // The graphics card gets everything ready before anyone looks at it
      void this.renderer.compileAsync(this.scene, this.camera).catch(() => null);
      group.visible = this.open === next;
      setTimeout(ready, 1500);
    };
    setTimeout(ready, 4500);
  }

  /** Builds the insides of the open places while the flight from space is on, so the picture never stops for it later. */
  async prepare(breathe: () => Promise<void> | void = () => {}) {
    for (const b of this.buildings.values()) {
      if (!b.place.open || !b.place.things.length || !finishes[b.place.id] || b.room) continue;
      const parts = this.furnishing(b);
      await inPieces(parts, breathe);
      // The graphics card gets everything ready before anyone looks at it
      for (const child of [...this.scene.children]) {
        b.room!.group.visible = true;
        void this.renderer.compileAsync(child, this.camera, this.scene).catch(() => null);
        b.room!.group.visible = this.open === b;
        await breathe();
      }
    }
  }

  /* ---------- the model ---------- */

  private buildTraffic(land: Land) {
    const ahead = new THREE.Vector3();

    // Each carriage follows the line on its own, so the train bends through the curves.
    const length = land.rail.getLength();
    const train = buildTrain();
    const { cars } = train;
    // The street lamps shine on its bodywork, like on the bus. The cars share these materials.
    const lit = new Set<THREE.Material>();
    for (const car of cars) for (const part of car.children) {
      if (!(part instanceof THREE.Mesh) || !['paint', 'trim', 'dark'].includes(part.name) || lit.has(part.material)) continue;
      lit.add(underLamps(part.material, 0, 0.12));
    }
    this.scene.add(...cars);
    this.train = cars[0]!;
    this.movers.push((s) => {
      train.update(s * 9, this.glow);
      cars.forEach((car, i) => {
        const at = (s * 9 + length * 0.36 - i * 5.8) % length;
        car.visible = at > 4;
        const t = Math.max(0, at) / length;
        land.rail.getPointAt(t, car.position);
        land.rail.getPointAt(Math.min(1, t + 0.002), ahead);
        car.position.y = ahead.y = RAIL_TOP;
        car.lookAt(ahead);
      });
    });

    // Sahan's dream car and the bus share the ring road, and wait when the train is about to cross.
    const road = ringRoad(land.ring, land.rail, { head: (s) => (s * 9 + length * 0.36) % length, length, speed: 9 });
    this.bus = buildBus(road, STOPS.map((stop) => this.o.places.find((p) => p.id === stop.place)?.name ?? ''));
    this.car = buildCar(road);
    this.scene.add(this.bus.group, this.bus.stops, this.car.group);
    this.movers.push((s) => {
      this.bus.move(s, this.glow, this.car);
      this.car.move(s, this.glow, this.bus.at);
    });
  }

  private *addBuilding(place: Place, index: number): Pieces {
    const m = yield* drawing(place.id, place.scaffold);
    // A place that is not open yet is plain white, like an architect's model
    const colourful = place.open || painted(place.id);
    const tint = colourful ? (colours[place.id]?.wall ?? 0xf0eadf) : 0xe4e3df;
    const body = new THREE.MeshStandardMaterial({ vertexColors: colourful, color: tint, roughness: 0.85, emissive: GOLD, emissiveIntensity: 0, transparent: true });
    const glass = new THREE.MeshStandardMaterial({ color: colourful ? 0x59646c : 0xb4b9bd, roughness: 0.3, emissive: 0xffc56b, emissiveIntensity: 0, transparent: true });
    const finish = finishes[place.id];
    if (finish) finished(body);
    underLamps(body);
    if (place.id === 'airport' || place.id === 'harbour') panes(glass, this.dusk, place.id === 'airport');
    const group = m.build(body, glass);
    const [x, z] = place.position;
    const base = baseOf(place);
    group.position.set(x, base, z);
    group.rotation.y = THREE.MathUtils.degToRad(place.turn);

    const hit = new THREE.Mesh(new THREE.BoxGeometry(reachOf(place.id)[0], m.height + 1, reachOf(place.id)[1]), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(x, base + m.height / 2, z);
    hit.rotation.y = group.rotation.y;
    hit.userData.place = place.id;
    this.scene.add(group, hit);
    const moving: Building['moving'] = [];
    if (!place.model) for (const part of movingFor(place.id)) {
      const shape = new Massing(finish);
      yield* one(() => part.build(shape));
      const object = shape.build(body, glass);
      object.position.set(...part.at);
      (part.door ? moving[part.door.on]!.object : group).add(object);
      moving.push({ object, swing: THREE.MathUtils.degToRad(part.swing ?? 0), door: !!part.door, ...(part.room ? { room: part.room } : {}) });
      yield;
    }

    if (colourful) signsFor(place.id).forEach((sign) => (sign.on === undefined ? group : moving[sign.on]!.object).add(this.paintSign(sign)));

    if (place.id === 'airport') {
      const dish = new Massing(finish);
      airportRadar(dish);
      const radar = dish.build(body, glass);
      radar.position.set(...RADAR);
      group.add(radar);
      this.movers.push((s) => (radar.rotation.y = -s * 0.7));
      const cloth = new Massing(finish);
      windsockCloth(cloth);
      const sock = cloth.build(body, glass);
      sock.position.set(...SOCK);
      sock.rotation.order = 'YZX';
      group.add(sock);
      this.movers.push((s) => {
        const wind = this.weather.now.wind;
        // It hangs when there is no wind, and stands out straight in a strong one
        sock.rotation.set(0, this.weather.blows - group.rotation.y + Math.sin(s * 0.9) * 0.12 + Math.sin(s * 2.3) * 0.05, -1.25 * (1 - THREE.MathUtils.smoothstep(wind, 0, 26)) + Math.sin(s * 3.1) * 0.05);
      });
      // Planes and vehicles that move get no snow from the map of the ground, and stay clear of its lamps
      const paint = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 })), 0, 0.16);
      const cabin = panes(new THREE.MeshStandardMaterial({ color: 0x59646c, roughness: 0.25, emissive: 0xffc56b, emissiveIntensity: 0 }), this.dusk, false);
      this.fleet = buildFleet((draw) => {
        const part = new THREE.Group();
        later(() => {
          const shape = new Massing(finish);
          draw(shape);
          part.add(...shape.build(paint, cabin).children);
          // Their shadow is drawn separately, so the sun's does not have to be worked out again for every picture
          part.children.forEach((o) => (o.castShadow = false));
        });
        return part;
      }, (sign) => this.paintSign(sign));
      this.fleet.onNews = (words) => {
        if (this.open?.place.id !== 'airport') return;
        this.o.sound.dingDong();
        this.o.onAirport('call', words);
      };
      // Thin, clear panes round the two controllers
      const pane = new THREE.Mesh(new THREE.CylinderGeometry(2.42, 1.98, 1.95, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0xbfe3ea, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, flatShading: true }));
      pane.position.set(RADAR[0] + 0.55, 13.72, RADAR[2] - 0.15);
      group.add(pane);
      group.add(this.fleet.group);
      this.movers.push((s) => {
        cabin.emissiveIntensity = this.glow * 0.9;
        this.dusk.value = this.glow;
        this.fleet!.move(s, this.glow, !!this.showing);
        // From high above nobody can make out the people and the small vehicles
        this.fleet!.small.forEach((o) => (o.visible &&= this.camera.position.distanceTo(group.position) < 95));
      });
    }

    if (place.id === 'harbour' && place.open) {
      const paint = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })), 0, 0.14);
      const cabin = panes(new THREE.MeshStandardMaterial({ color: 0x59646c, roughness: 0.25, emissive: 0xffc56b, emissiveIntensity: 0 }), this.dusk, false);
      const warm = new THREE.MeshStandardMaterial({ color: 0x59483a, roughness: 0.3, emissive: 0xffc873, emissiveIntensity: 0.85 });
      const wet = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.12 })), 0, 0.14);
      this.port = buildPort((draw, lit) => {
        const part = new THREE.Group();
        later(() => {
          const shape = new Massing(finish);
          draw(shape);
          part.add(...shape.build(lit ? wet : paint, lit ? warm : cabin).children);
          part.children.forEach((o) => (o.castShadow = false));
        });
        return part;
      }, (sign) => this.paintSign(sign));
      group.add(this.port.group);
      this.port.guns.listen((what, at) => {
        const far = this.port!.group.localToWorld(at.clone()).distanceTo(this.camera.position);
        const loud = 1 - THREE.MathUtils.smoothstep(far, 20, what === 'gun' || what === 'burst' ? 260 : 150);
        if (loud > 0 && !this.indoors) this.o.sound.gun(what, loud);
      });
      this.movers.push((s) => {
        this.port!.group.visible = this.intro >= 1;
        cabin.emissiveIntensity = this.glow * 0.9;
        this.dusk.value = this.glow;
        const port = this.port!;
        port.visited = this.open?.place.id === 'harbour' && !this.watching;
        this.sight.setFromProjectionMatrix(this.seeing.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
        port.seen = !!this.watching || this.sight.intersectsSphere(this.ball.set(port.group.localToWorld(this.ball.center.copy(port.patrol.at)), 14));
        port.move(s, this.glow);
      });
    }

    if (place.id === 'cinema' && place.open) {
      const pane = panes(new THREE.MeshStandardMaterial({ color: 0x3a2a2c, roughness: 0.2, emissive: 0xffa95c, emissiveIntensity: 0.25 }), this.dusk, false);
      this.cinema = buildFront((draw) => {
        const shape = new Massing(finish);
        draw(shape);
        return shape.build(body, pane);
      }, () => this.wake());
      this.cinema.hang(LISTINGS);
      group.add(this.cinema.group);
      this.movers.push((s) => this.cinema!.move(s, this.glow));
    }

    if (place.id === 'shop' && place.open) {
      this.shop = buildShop(place.name, { ...this.o.goods, ids: this.o.goods.products.map((g) => g.id) }, () => this.wake());
      group.add(this.shop.group);
      this.movers.push((s) => this.shop!.move(s, isDark(this.hour), this.glow, this.camera.position.distanceTo(group.position), this.o.reducedMotion) && this.wake());
    }

    if (place.id === 'coffee-shop' && place.open) {
      this.cafe = buildCafe(place.name, this.camera, () => this.wake());
      group.add(this.cafe.group);
      this.movers.push((s) => this.moveCafe(s, this.camera.position.distanceTo(group.position)));
    }

    if (place.id === 'station') {
      const platforms = (this.platforms = buildPlatforms(place.name, place.boards, () => this.wake()));
      group.add(platforms.group);
      // It fades, shines and lights its windows like the buildings around it, also for people who want no movement
      this.movePlatforms = () => platforms.move(this.hour, { opacity: body.opacity, shine: body.emissiveIntensity, windows: glass.emissiveIntensity / 1.5 });
    }

    if (place.id === 'offices') {
      const firms = buildFirms(place.name, () => this.wake());
      group.add(firms.group);
      this.moveFirms = (s) => firms.move(this.o.reducedMotion ? 0 : s, { opacity: body.opacity, shine: body.emissiveIntensity, night: this.glow, far: this.camera.position.distanceTo(group.position) });
    }

    if (place.id === 'basketball-court' && place.open) {
      this.court = buildCourt(() => this.wake(), (what, hard, at) => {
        const far = this.court!.group.localToWorld(at.clone()).distanceTo(this.camera.position);
        this.o.sound.court(what, Math.min(1, hard / 5.5) * (1 - THREE.MathUtils.smoothstep(far, 6, 40)));
      });
      group.add(this.court.group);
      this.movers.push((s) => this.moveCourt(s));
    }
    if (place.id === 'newspaper' && place.open) {
      const daily = (this.daily = buildDaily(() => this.wake()));
      group.add(daily.group);
      this.movers.push((s) => {
        if (daily.printing || daily.held) this.holdPage();
        if (daily.move(s, this.glow, this.camera.position.distanceTo(group.position), this.o.reducedMotion)) this.wake();
      });
    }

    if (place.id === 'secret-lair' && place.open) {
      this.hatch = buildHatch(body, glass);
      group.add(this.hatch.group);
      this.movers.push((s) => this.hatch!.move(this.o.reducedMotion ? 1.3 : s, this.open?.place.id === 'secret-lair' ? 1 : this.glow, 1 - THREE.MathUtils.smoothstep(this.camera.position.distanceTo(group.position), 14, 70)));
    }

    if (place.id === 'signal-tower' && place.open) {
      this.signal = buildSignal(body, glass);
      group.add(this.signal.group);
      this.movers.push((s) => this.signal!.move(s, this.glow, this.o.reducedMotion));
    }

    const building: Building = { place, group, body, glass, hit, moving, height: m.height, delay: ((index * 7) % 23) / 23 };
    this.buildings.set(place.id, building);
    if (place.model) void this.loadModel(place.model, building);

    const festive = isChristmas() && place.id === 'clock-tower';
    const el = this.label('div', this.o.labels, festive ? 'Christmas square' : place.nightOnly ? 'What is that?' : place.name, () => this.o.onPlace(place.id));
    if (!place.open && !festive) el.dataset.closed = '';
    this.labels.set(place.id, { el, at: new THREE.Vector3(x, base + m.height + 1.6, z), main: festive || (place.open && !place.nightOnly) });
  }

  private platforms: Platforms | null = null;
  private movePlatforms: (() => void) | null = null;
  private moveFirms: ((s: number) => void) | null = null;
  private moveVisitors: ((s: number) => void) | null = null;
  /** The clock shows a moment of the past, when nobody of today was here. */
  private get clockTurned() {
    return this.clockHour !== null;
  }
  private hatch: Hatch | null = null;
  private cinema: Front | null = null;
  private signal: Signal | null = null;
  /** At the ticket window, or in front of the whole building. */
  private atBooth = false;
  hangPosters(list: Listings) {
    this.cinema?.hang(list);
    this.wake();
  }
  private fleet: Fleet | null = null;
  private port: Port | null = null;
  private sight = new THREE.Frustum();
  private seeing = new THREE.Matrix4();
  private ball = new THREE.Sphere();
  private dusk = { value: 0 };
  private weather = new Sky(isChristmas());
  setWeather(now: Weather) {
    this.weather.now = now;
    this.wetCafe();
    this.wake();
  }

  private paintSign({ text, at, size: [w, h], colour, arch = 0, turn = 0, lying = false }: Sign) {
    const canvas = document.createElement('canvas');
    const scale = 1024 / w;
    canvas.width = 1024;
    canvas.height = Math.round(h * scale);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const draw = canvas.getContext('2d')!;
    // The page's own letters may arrive a little later
    void document.fonts.load('700 80px "Hanken Grotesk Variable"').catch(() => null).then(() => {
      const letter = (h - arch) * scale * 0.72;
      draw.font = `700 ${letter}px "Hanken Grotesk Variable", sans-serif`;
      draw.fillStyle = colour;
      draw.textAlign = 'center';
      draw.textBaseline = 'middle';
      const wide = [...text].map((c) => draw.measureText(c).width);
      const total = wide.reduce((a, b) => a + b, 0);
      const spread = Math.min(1.25, 980 / total);
      let x = 512 - (total * spread) / 2;
      [...text].forEach((c, i) => {
        const middle = x + (wide[i]! * spread) / 2;
        x += wide[i]! * spread;
        const t = (middle / 1024) * Math.PI;
        draw.save();
        draw.translate(middle, canvas.height - ((h - arch) / 2 + Math.sin(t) * arch) * scale);
        draw.rotate(-Math.atan((Math.cos(t) * Math.PI * arch) / w));
        draw.scale(Math.min(1, spread), 1);
        draw.fillText(c, 0, 0);
        draw.restore();
      });
      map.needsUpdate = true;
      this.wake();
    });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(w, h), underLamps(new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0.35));
    sign.position.set(...at);
    sign.rotation.y = THREE.MathUtils.degToRad(turn);
    if (lying) sign.rotation.x = -Math.PI / 2;
    // After its wall, which is drawn as see-through too
    sign.renderOrder = 1;
    sign.receiveShadow = true;
    return sign;
  }

  /** Swaps a grey stand-in for a Blender model. The model's origin sits at the centre of the plot. */
  private async loadModel(url: string, b: Building) {
    try {
      const { loadGlb } = await import('./models');
      const model = await loadGlb(url);
      b.group.clear();
      model.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.castShadow = o.receiveShadow = true;
      });
      b.group.add(model);
      const box = new THREE.Box3().setFromObject(model);
      b.height = box.max.y;
      this.labels.get(b.place.id)!.at.y = b.group.position.y + b.height + 1.6;
      b.hit.scale.y = (b.height + 1) / (b.hit.geometry as THREE.BoxGeometry).parameters.height;
      b.hit.position.y = b.group.position.y + b.height / 2;
      this.renderer.shadowMap.needsUpdate = true;
    } catch (error) {
      console.warn(`Could not load ${url}, so the grey stand-in stays.`, error);
    }
  }

  private buildClock() {
    const tower = this.buildings.get('clock-tower');
    if (!tower || tower.place.model) return;
    const ink = new THREE.MeshStandardMaterial({ color: 0x1c1512, roughness: 0.5 });
    const dial = towerDial();
    const { bell, brass } = towerBell();
    tower.group.add(bell);
    this.bell = { bell, brass, dial };
    const [disc, long, short, cap] = [new THREE.CircleGeometry(CLOCK.r, 64), towerHand(1.12, 0.085), towerHand(0.74, 0.12), new THREE.SphereGeometry(0.1, 14, 10)];
    const ring = towerRing();
    for (const side of [0, 1, 2, 3]) {
      const face = new THREE.Group();
      face.rotation.y = (side * Math.PI) / 2;
      const plate = new THREE.Mesh(side ? disc : dialPart('ring'), dial);
      plate.position.set(0, CLOCK.y, CLOCK.out);
      const middle = new THREE.Mesh(cap, brass);
      middle.position.set(0, CLOCK.y, CLOCK.out + 0.12);
      const hand = (shape: THREE.BufferGeometry, out: number) => {
        const pivot = new THREE.Mesh(shape, ink);
        pivot.position.set(0, CLOCK.y, CLOCK.out + out);
        face.add(pivot);
        return pivot;
      };
      const frame = new THREE.Mesh(ring, brass);
      frame.position.copy(plate.position);
      face.add(plate, middle, frame);
      const hands = { hour: hand(short, 0.03), minute: hand(long, 0.08) };
      this.hands.push(hands);
      tower.group.add(face);
      if (side) continue;
      // The middle of the front dial can slide aside
      const half = (which: 'left' | 'right') => {
        const h = new THREE.Mesh(dialPart(which), dial);
        h.position.set(0, CLOCK.y, CLOCK.out - 0.02);
        face.add(h);
        return h;
      };
      const halves = { left: half('left'), right: half('right') };
      if (tower.place.open) this.years = buildYears({
        moments: this.o.moments, face, halves, hands, cap: middle, still: this.o.reducedMotion, brass,
        scenes: () => import('./tower/scenes'),
        setHands: () => this.setHands(),
        onTick: () => this.o.sound.tock(),
        onArrive: (i) => {
          this.o.sound.strike();
          this.o.onMoment(i);
        },
      });
    }
  }
  private bell: { bell: THREE.Group; brass: THREE.MeshStandardMaterial; dial: THREE.MeshStandardMaterial } | null = null;

  /* ---------- the moments in the clock ---------- */

  private years: Years | null = null;
  /** Someone stands before the open clock, or is on the way there. */
  private atClock = false;
  /** What hour the moment on the clock gives the city, once it has one. */
  private clockHour: number | null = null;

  /** Up to the clock, whose middle opens. */
  openClock(inset: Inset) {
    const b = this.open;
    if (!this.years || b?.place.id !== 'clock-tower' || this.atClock) return;
    this.insetTo = inset;
    this.atClock = true;
    const v = this.view(b);
    this.clearSight(b, v);
    setTimeout(() => this.atClock && this.years!.open(true), this.o.reducedMotion ? 0 : 1700);
    this.fly(v.position, v.target);
  }

  /** The clock closes, and the camera goes back to where the whole tower can be seen. Without `back` it stays where it is, because someone is going elsewhere. */
  closeClock(inset: Inset, back = true) {
    if (!this.atClock) return;
    this.atClock = false;
    this.years!.open(false);
    this.clockHour = null;
    this.setTime(this.mode);
    if (!back || !this.open) return;
    this.insetTo = inset;
    const v = this.view(this.open);
    this.clearSight(this.open, v);
    this.fly(v.position, v.target);
  }

  turnClock(index: number) {
    if (this.atClock && this.years!.isOpen) this.years!.turnTo(index);
    this.wake();
  }

  /** Where the pointer is on the clock: its angle, and how far from the middle in sizes of the dial. */
  private onDial(e: PointerEvent) {
    const { group } = this.buildings.get('clock-tower')!;
    const r = this.o.canvas.getBoundingClientRect();
    const at = (x: number) => group.localToWorld(new THREE.Vector3(x, CLOCK.y, CLOCK.out)).project(this.camera);
    const [middle, edge] = [at(0), at(CLOCK.r)];
    const px = (v: THREE.Vector3) => [r.left + ((v.x + 1) / 2) * r.width, r.top + ((1 - v.y) / 2) * r.height] as const;
    const [[x, y], [ex, ey]] = [px(middle), px(edge)];
    const [dx, dy] = [e.clientX - x, e.clientY - y];
    return { angle: Math.atan2(dx, -dy), far: Math.hypot(dx, dy) / Math.hypot(ex - x, ey - y) };
  }

  /** A finger or a mouse that takes hold of the clock turns its hands, and doesn't move the camera. */
  private holdClock() {
    const c = this.o.canvas;
    let held: { id: number; last: number; turned: number } | null = null;
    c.addEventListener('pointerdown', (e) => {
      if (!this.atClock || !this.years?.isOpen || this.flight || held || e.button !== 0) return;
      const { angle, far } = this.onDial(e);
      if (far > 1.25) return;
      e.stopImmediatePropagation();
      c.setPointerCapture(e.pointerId);
      held = { id: e.pointerId, last: angle, turned: 0 };
      this.years.hold();
      c.style.cursor = 'grabbing';
    });
    c.addEventListener('pointermove', (e) => {
      if (!this.atClock || !this.years) return;
      if (!held) {
        if (e.pointerType !== 'touch') c.style.cursor = this.onDial(e).far < 1.25 ? 'grab' : '';
        return;
      }
      if (e.pointerId !== held.id) return;
      e.stopImmediatePropagation();
      const { angle, far } = this.onDial(e);
      // Right at the middle a small move would be a whole turn
      if (far > 0.12) held.turned += Math.atan2(Math.sin(angle - held.last), Math.cos(angle - held.last)) / (Math.PI * 2);
      held.last = angle;
      this.years.drag(held.turned);
      this.wake();
    });
    for (const end of ['pointerup', 'pointercancel'] as const) c.addEventListener(end, (e) => {
      if (e.pointerId !== held?.id) return;
      e.stopImmediatePropagation();
      held = null;
      this.years!.let();
      c.style.cursor = 'grab';
    });
  }

  private stepClock(ms: number, now: number) {
    if (!this.years?.step(ms / 1000, now / 1000)) return;
    if (!this.atClock || !this.years.isOpen) return;
    // Between two moments the light goes from the hour of one to the hour of the other
    const { at } = this.years;
    const { moments } = this.o;
    const last = moments.length - 1;
    const a = THREE.MathUtils.clamp(Math.floor(at), 0, last);
    const want = THREE.MathUtils.lerp(moments[a]!.hour, moments[Math.min(last, a + 1)]!.hour, THREE.MathUtils.clamp(at - a, 0, 1));
    const from = this.clockHour ?? this.hour;
    const hour = this.o.reducedMotion ? want : from + (want - from) * Math.min(1, ms / 260);
    this.clockHour = hour;
    if (Math.abs(hour - this.hour) < 0.02) return;
    this.hour = hour;
    this.applyLight();
  }

  /** It swings while midnight strikes, and comes to rest slowly. */
  private swingBell() {
    if (!this.bell) return;
    const s = this.showing;
    const t = s && !s.tale && !this.o.reducedMotion ? this.showTime : -1;
    this.bell.bell.rotation.x = t > 0 ? Math.sin((t * Math.PI) / 0.875) * 0.55 * Math.min(1, t * 2) * (1 - THREE.MathUtils.smoothstep(t, 19, 24)) : 0;
  }

  private label(tag: 'div' | 'button', into: HTMLElement, text: string, click: () => void) {
    const el = document.createElement(tag);
    el.className = 'tag';
    el.textContent = text;
    el.addEventListener('click', click);
    into.append(el);
    return el;
  }

  /* ---------- camera ---------- */

  private get free() {
    return { w: Math.max(200, this.size.w - this.insetTo.left - this.insetTo.right), h: Math.max(160, this.size.h - this.insetTo.bottom) };
  }

  /** How far back the camera must be for a w by h view to fit in the free space. */
  private distance(w: number, h: number) {
    const tan = Math.tan(THREE.MathUtils.degToRad(this.lens / 2));
    const perPixel = (2 * tan) / this.size.h;
    return Math.max(w / (perPixel * this.free.w), h / (perPixel * this.free.h));
  }

  /** What the view of the whole city turns around. A tall screen cuts off the sides, so there it moves over to keep Home in the picture. */
  private get middle() {
    return this.size.w < this.size.h ? new THREE.Vector3(-13, 0, 4) : this.port ? new THREE.Vector3(-6, 0, 4) : CENTRE.clone();
  }

  private overview() {
    const portrait = this.size.w < this.size.h;
    this.lens = LENS;
    this.controls.minAzimuthAngle = -Infinity;
    this.controls.maxAzimuthAngle = Infinity;
    const d = this.distance(portrait ? 104 : this.port ? 194 : 172, portrait ? 84 : 104);
    // Haze starts behind the island, however far back the camera has to stand.
    Object.assign(this.scene.fog!, { near: d * 1.15, far: d * 2.9 });
    this.controls.minDistance = 40;
    this.controls.maxDistance = d * 1.2;
    this.controls.enablePan = true;
    this.controls.maxPolarAngle = 1.22;
    Object.assign(this.controls, { minPolarAngle: 0.45, minAzimuthAngle: -Infinity, maxAzimuthAngle: Infinity });
    this.controls.touches.ONE = THREE.TOUCH.PAN;
    return new THREE.Vector3(0.36, 0.72, 0.86).normalize().multiplyScalar(d).add(this.middle);
  }

  /** Whether someone went close to the city by themselves, without choosing a building. */
  private near = false;
  private lookNear() {
    const near = !this.open && this.camera.position.distanceTo(this.controls.target) < this.controls.maxDistance * 0.5;
    if (near !== this.near) this.o.onNear((this.near = near));
  }

  private view(b: Building) {
    const [x, z] = b.place.position;
    this.lens = LENS;
    this.controls.minAzimuthAngle = -Infinity;
    this.controls.maxAzimuthAngle = Infinity;
    this.controls.minPolarAngle = 0.45;
    this.controls.enableRotate = !this.picture;
    if (this.picture) return this.pictureView(b.room!.prints.get(this.picture)!.mesh);
    if (b.room?.rooms.size) return this.houseView(b);
    if (b.place.id === 'clock-tower' && this.atClock) {
      const d = this.distance(3.5, 3.9);
      const facing = b.group.rotation.y;
      const target = new THREE.Vector3(0, CLOCK.y + 0.16, CLOCK.out).applyAxisAngle(UP, facing).add(b.group.position);
      Object.assign(this.controls, { minDistance: d * 0.6, maxDistance: d * 1.3, enablePan: false, minPolarAngle: 1.12, maxPolarAngle: 1.62, minAzimuthAngle: facing - 0.4, maxAzimuthAngle: facing + 0.4 });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      // A little from above, so the floor of the stage can be seen
      return { target, position: new THREE.Vector3(0, 0.21, 1).normalize().applyAxisAngle(UP, facing).multiplyScalar(d).add(target) };
    }
    this.controls.maxPolarAngle = 1.22;
    if (this.christmas && b.place.id === 'clock-tower') {
      // Close to the tree and the crib, a little from the right
      const d = this.distance(15.5, 13.5);
      const target = new THREE.Vector3(0.3, 3.9, 4).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
      const dir = new THREE.Vector3(-0.08, 0.26, 1).applyAxisAngle(UP, b.group.rotation.y).normalize();
      Object.assign(this.controls, { minDistance: d * 0.35, maxDistance: d * 1.8, enablePan: false });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      return { position: target.clone().addScaledVector(dir, d), target };
    }
    if (b.place.id === 'harbour' && this.port) return this.harbourView(b);
    if (b.place.id === 'cinema' && this.cinema) {
      const v = CINEMA_VIEW[this.atBooth ? 'booth' : 'front'];
      const [wide, high] = v.size;
      const at = (p: readonly [number, number, number]) => new THREE.Vector3(...p).applyAxisAngle(UP, b.group.rotation.y);
      const d = this.distance(wide, high);
      const target = at(v.target).add(b.group.position);
      // Looking round stays in front of the building, or the camera would end up behind its walls
      const [side, facing] = [this.atBooth ? 0.7 : 0.9, b.group.rotation.y];
      Object.assign(this.controls, { minDistance: this.atBooth ? 2 : 7, maxDistance: d * 1.5, enablePan: false, maxPolarAngle: 1.5, minPolarAngle: this.atBooth ? 1.15 : 0.7, minAzimuthAngle: facing - side, maxAzimuthAngle: facing + side });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      return { target, position: at(v.from).normalize().multiplyScalar(d).add(target) };
    }
    if (b.place.id === 'secret-lair') {
      const at = (v: readonly [number, number, number]) => new THREE.Vector3(...v).applyAxisAngle(UP, b.group.rotation.y);
      const d = this.distance(...HATCH_VIEW.size);
      const target = at(HATCH_VIEW.target).add(b.group.position);
      Object.assign(this.controls, { minDistance: 4.5, maxDistance: d * 1.7, enablePan: false });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      return { target, position: at(HATCH_VIEW.from).normalize().multiplyScalar(d).add(target) };
    }
    if (b.place.id === 'signal-tower' && this.signal) {
      const at = (v: readonly [number, number, number]) => new THREE.Vector3(...v).applyAxisAngle(UP, b.group.rotation.y);
      const d = this.distance(...SIGNAL_VIEW.size);
      const target = at(SIGNAL_VIEW.target).add(b.group.position);
      Object.assign(this.controls, { minDistance: 7, maxDistance: d * 1.6, enablePan: false, maxPolarAngle: 1.5 });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      return { target, position: at(SIGNAL_VIEW.from).normalize().multiplyScalar(d).add(target) };
    }
    if (b.place.id === 'station') {
      const facing = b.group.rotation.y;
      // On an upright screen the camera would stand inside the airport, so there it sees more from closer by
      const tall = this.size.w < this.size.h;
      if (tall) this.lens = STATION_VIEW.tall.lens;
      const [wide, high] = tall ? STATION_VIEW.tall.size : STATION_VIEW.size;
      const d = this.distance(wide, high);
      Object.assign(this.controls, { minDistance: 6, maxDistance: d * 1.6, enablePan: false, maxPolarAngle: 1.5 });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      const target = this.inYard(b, STATION_VIEW.target);
      return { target, position: new THREE.Vector3(...STATION_VIEW.from).applyAxisAngle(UP, facing).normalize().multiplyScalar(d).add(target) };
    }
    if (b.place.id === 'offices') {
      const [wide, high] = this.size.w < this.size.h ? OFFICES_VIEW.tall : OFFICES_VIEW.size;
      const d = this.distance(wide, high);
      Object.assign(this.controls, { minDistance: 6, maxDistance: d * 1.6, enablePan: false, maxPolarAngle: 1.5 });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      const target = this.inYard(b, OFFICES_VIEW.target);
      return { target, position: new THREE.Vector3(...OFFICES_VIEW.from).applyAxisAngle(UP, b.group.rotation.y).normalize().multiplyScalar(d).add(target) };
    }
    if (b.place.id === 'shop' && this.shop) return this.shopView(b);
    if (b.place.id === 'coffee-shop' && this.cafe) return this.cafeView(b);
    if (b.place.id === 'basketball-court' && this.court) return this.courtView(b);
    if (b.place.id === 'newspaper' && this.daily) {
      const facing = b.group.rotation.y;
      const [wide, high] = this.size.w < this.size.h ? DAILY_VIEW.tall : DAILY_VIEW.size;
      const d = this.distance(wide, high);
      const target = this.inYard(b, DAILY_VIEW.target);
      Object.assign(this.controls, { minDistance: 7, maxDistance: d * 1.6, enablePan: false, maxPolarAngle: 1.5, minAzimuthAngle: facing - 1, maxAzimuthAngle: facing + 1 });
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      return { target, position: new THREE.Vector3(...DAILY_VIEW.from).applyAxisAngle(UP, facing).normalize().multiplyScalar(d).add(target) };
    }
    const inside = !!b.room;
    const target = new THREE.Vector3(x, inside ? 1.9 : b.place.id === 'airport' ? 3 : b.height * 0.45, z);
    // An upright screen cannot hold the whole runway from the side
    const tall = b.place.id === 'airport' && this.size.w < this.size.h;
    if (b.place.id === 'airport' && !tall) target.add(new THREE.Vector3(5, 0, 3).applyAxisAngle(UP, b.group.rotation.y));
    const wide = b.place.id === 'airport' ? 82 : 22;
    const d = inside ? this.distance(ROOM_SIZE * 1.75, ROOM_SIZE * 1.5) : this.distance(wide, Math.max(18, b.height * 1.7));
    const dir = inside ? new THREE.Vector3(0.62, 0.62, 1) : new THREE.Vector3(0.5, 0.5, 1);
    dir.applyAxisAngle(UP, b.group.rotation.y);
    // Looking around stays close to the place, so nobody zooms away from it by accident.
    this.controls.minDistance = Math.min(12, d * 0.4);
    this.controls.maxDistance = d * 1.35;
    this.controls.enablePan = false;
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    if (tall) {
      // From beyond the end of the runway, which runs up the screen: planes take off over your head
      const at = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
      const view = { position: at(-98, 44, 36), target: at(-6, 2, 1) };
      this.controls.maxDistance = 150;
      return view;
    }
    const thing = this.focused ? b.room?.things.get(this.focused) : null;
    if (thing) {
      const close = this.inRoom(b, thing.top).setY(1.6);
      target.lerp(close, 0.7);
      return { target, position: dir.normalize().multiplyScalar(d * 0.68).add(target) };
    }
    return { target, position: dir.normalize().multiplyScalar(d).add(target) };
  }

  /* ---------- the basketball court ---------- */

  court: Court | null = null;
  /** The spot someone shoots from, while they play. */
  private spot: number | null = null;

  private courtView(b: Building) {
    const tall = this.size.w < this.size.h;
    const facing = b.group.rotation.y;
    if (this.spot !== null) {
      const { eye, look } = this.court!.view(this.spot, tall);
      this.lens = tall ? 58 : 57;
      Object.assign(this.controls, { minDistance: 0.5, maxDistance: 40, enablePan: false, minPolarAngle: 0, maxPolarAngle: Math.PI });
      return { position: this.inYard(b, [eye.x, eye.y, eye.z]), target: this.inYard(b, [look.x, look.y, look.z]) };
    }
    const d = tall ? this.distance(17, 17) : this.distance(...COURT_VIEW.size);
    const target = this.inYard(b, COURT_VIEW.target);
    Object.assign(this.controls, { minDistance: 8, maxDistance: d * 1.5, enablePan: false, maxPolarAngle: 1.42 });
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    return { target, position: new THREE.Vector3(...COURT_VIEW.from).applyAxisAngle(UP, facing).normalize().multiplyScalar(d).add(target) };
  }

  /** Walks onto the court, to the next spot, or back to the edge. */
  toSpot(spot: number | null, inset: Inset, done?: () => void) {
    const b = this.open;
    if (!this.court || b?.place.id !== 'basketball-court') return;
    const from = this.spot;
    this.spot = spot;
    this.insetTo = inset;
    this.nameCourt();
    const v = this.view(b);
    this.fly(v.position, v.target, spot === null || from === null ? 2100 : from === spot ? 0 : 1150, done, true);
  }

  /** The way in, over the hoop. */
  private nameCourt() {
    this.thingLabels.forEach((l) => l.el.remove());
    this.thingLabels = [];
    const b = this.open;
    if (!b || this.spot !== null) return;
    const el = this.label('button', this.o.things, 'Take a shot', () => this.o.onCourt());
    el.classList.add('tag--thing', 'tag--door');
    this.thingLabels.push({ id: 'court', el, at: this.inYard(b, [RIM.x, RIM.y + 1.1, 0]) });
  }

  private moveCourt(s: number) {
    const b = this.buildings.get('basketball-court');
    if (b && this.court!.move(s, this.camera.position.distanceTo(b.group.position), this.o.reducedMotion)) this.wake();
  }

  /* ---------- the newspaper ---------- */

  private daily: Daily | null = null;
  /** The stories in the paper, for its front page and the lamps along the front. */
  setPaper(stories: Parameters<Daily['news']>[0]) {
    this.daily?.news(stories);
    this.cafe?.news(stories);
    this.wake();
  }
  /** Writes something else on the name of a place in the city. */
  callPlace(id: string, words: string) {
    const label = this.labels.get(id);
    if (!label) return;
    label.el.textContent = words;
    delete label.box;
  }
  /** The press speeds up, and the new front page comes to whoever is watching. */
  printPaper(done: () => void) {
    if (!this.daily || this.open?.place.id !== 'newspaper') return;
    this.daily.putBack();
    this.holdPage();
    this.daily.print(done);
    if (this.o.reducedMotion) {
      this.daily.move(0, this.glow, 0, true);
      this.holdPage();
    }
    this.wake();
  }
  putPaperBack() {
    this.daily?.putBack();
    if (this.o.reducedMotion) for (const s of [0, 1]) this.daily?.move(s, this.glow, 0, true);
    this.wake();
  }
  /** Keeps the page in the middle of the free part of the screen, straight in front of the camera. */
  private holdPage() {
    const daily = this.daily!;
    const away = 4;
    const perPixel = (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))) / this.size.h;
    const size = Math.max(0.2, Math.min((this.free.h - 120) / 1.2, (this.free.w - 48) / 0.9)) * perPixel * away;
    const eye = daily.group.worldToLocal(this.camera.position.clone());
    const toward = daily.group.worldToLocal(this.controls.target.clone()).sub(eye).normalize();
    const turn = daily.group.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(this.camera.quaternion);
    // A little lower than the middle, clear of the header
    daily.hold(eye.addScaledVector(toward, away).add(new THREE.Vector3(0, -28 * perPixel * away, 0).applyQuaternion(turn)), size, turn);
  }

  /* ---------- the coffee shop ---------- */

  private cafe: Cafe | null = null;
  /** Where someone is in the coffee shop, or null while they are outside. */
  private cafeAt: Exclude<Stop, 'out'> | Section | null = null;
  /** Someone asked for rain at the window. */
  private rainy = false;
  /** A finger on the glass draws, and doesn't turn the head. */
  private drawing = false;

  private cafeView(b: Building) {
    const tall = this.size.w < this.size.h;
    const facing = b.group.rotation.y;
    const at = this.cafeAt;
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    if (!at) {
      const d = tall ? this.distance(11.5, 11) : this.distance(...CAFE_VIEW.size);
      const target = this.inYard(b, CAFE_VIEW.target);
      Object.assign(this.controls, { minDistance: 8, maxDistance: d * 1.6, enablePan: false, maxPolarAngle: 1.5, minAzimuthAngle: facing - 0.7, maxAzimuthAngle: facing + 1.7 });
      return { target, position: new THREE.Vector3(...CAFE_VIEW.from).applyAxisAngle(UP, facing).normalize().multiplyScalar(d).add(target) };
    }
    const { free, size } = this;
    const spot = at in EYES ? (at as keyof typeof EYES) : 'board';
    let [eye, look] = [new THREE.Vector3(...EYES[spot].at), new THREE.Vector3(...EYES[spot].see)];
    /** The lens opens until something this large is in the free part of the picture. */
    const fit = (w: number, h: number, away: number, most: number) => THREE.MathUtils.clamp(2 * THREE.MathUtils.radToDeg(Math.atan((Math.max(w / free.w, h / (free.h - 40)) * size.h) / 2 / away)), 20, most);
    if (spot === 'board') {
      const part = at === 'board' ? { at: look, w: 4.15, h: 2.25 } : this.cafe!.part(at as Section);
      look = part.at.clone();
      const away = at === 'board' ? eye.x - look.x : 2.5;
      eye = look.clone().add(new THREE.Vector3(away, 0, 0));
      this.lens = fit(part.w * 1.06, part.h * 1.12, away, 100);
    } else if (spot === 'records') {
      // On a narrow screen it takes a step back
      if (tall) eye.x -= 0.75;
      this.lens = fit(1.75, 1.5, eye.distanceTo(look), 84);
    } else if (spot === 'tv') {
      // Large enough to watch: at most the width of the page, and never smaller than YouTube asks for
      this.lens = fit(TV_ROOM[0], TV_ROOM[1], eye.distanceTo(look), 84);
    } else {
      this.lens = tall ? (spot === 'seat' ? 84 : 74) : EYES[spot].lens;
      // On a narrow screen the drink matters more than the paper
      if (tall && spot === 'seat') look.x -= 0.09;
    }
    // Looking round turns the head: the camera circles a spot right in front of it
    const way = look.sub(eye).normalize();
    const [position, target] = [this.inYard(b, eye.toArray()), this.inYard(b, eye.addScaledVector(way, HEAD).toArray())];
    const turn = Math.atan2(position.x - target.x, position.z - target.z);
    const [wide, up, down] = spot === 'board' ? [0.16, 0.1, 0.1] : spot === 'seat' ? [1.75, 0.5, 0.62] : spot === 'window' ? [0.5, 0.3, 0.3] : [0.5, 0.25, 0.25];
    const level = Math.acos(THREE.MathUtils.clamp((position.y - target.y) / HEAD, -1, 1));
    Object.assign(this.controls, { minDistance: HEAD, maxDistance: HEAD, enablePan: false, minPolarAngle: level - down, maxPolarAngle: level + up, minAzimuthAngle: turn - wide, maxAzimuthAngle: turn + wide });
    return { target, position };
  }

  /** Round the corner and through the door, to the counter or straight to the board. */
  enterCafe(to: 'counter' | 'board', inset: Inset, done: (inside: boolean) => void) {
    const b = this.open;
    if (!this.cafe || b?.place.id !== 'coffee-shop' || this.cafeAt) return done(false);
    this.goInCafe(b, 'out', to, inset, () => done(true));
  }
  leaveCafe(inset: Inset) {
    const b = this.open;
    if (!this.cafe || b?.place.id !== 'coffee-shop' || !this.cafeAt) return;
    this.goInCafe(b, this.cafeStop, null, inset, () => this.nameEntrance(b));
  }
  /** From one spot in the room to another, as a person would go there. */
  cafeTo(to: Exclude<Stop, 'out'> | Section, inset: Inset, done?: () => void) {
    const b = this.open;
    if (this.cafe && b && this.cafeAt) this.goInCafe(b, this.cafeStop, to, inset, done);
  }
  private get cafeStop(): Stop {
    const at = this.cafeAt;
    return !at ? 'out' : at in EYES ? (at as Stop) : 'board';
  }
  private goInCafe(b: Building, from: Stop, to: Exclude<Stop, 'out'> | Section | null, inset: Inset, done?: () => void) {
    this.insetTo = inset;
    this.cafeAt = to;
    const v = this.view(b);
    this.stroll(b, v, route(from, this.cafeStop, this.inCafe(v)), done);
  }
  /** A view of the city, in the measures of the coffee shop. */
  private inCafe(v: { position: THREE.Vector3; target: THREE.Vector3 }) {
    const room = this.cafe!.group;
    return { at: room.worldToLocal(v.position.clone()).toArray(), see: room.worldToLocal(v.target.clone()).toArray() };
  }

  /** One walk through the coffee shop. `along` is told the time, for whatever else happens on the way. */
  private stroll(b: Building, v: { position: THREE.Vector3; target: THREE.Vector3 }, marks: Mark[], done?: () => void, along?: (s: number) => void, lens?: (s: number) => number) {
    const cafe = this.cafe!;
    const { sound } = this.o;
    this.drawing = false;
    this.nameCafe(true);
    const end = () => {
      cafe.door(0);
      const chair = marks.findLast((m) => m.chair !== undefined)?.chair;
      if (chair !== undefined) cafe.chair(chair);
      this.hearRoom();
      this.nameCafe();
      done?.();
    };
    if (this.o.reducedMotion) {
      along?.(1e6);
      return this.fly(v.position, v.target, 0, end);
    }
    // The controls know the limits of the next spot already, so they must not move the camera now
    const { at, see } = this.inCafe({ position: this.camera.position, target: this.controls.target });
    const eye = new THREE.Vector3(...at);
    const w = walk(eye, new THREE.Vector3(...see).sub(eye), cafe.chairAt, marks);
    const [reach, reached] = [this.camera.position.distanceTo(this.controls.target), v.position.distanceTo(v.target)];
    const facing = b.group.rotation.y;
    this.fly(v.position, v.target, w.long * 1000, end, true);
    const f = this.flight!;
    if (lens) f.zoom = lens;
    f.cut = () => cafe.door(0);
    let [stepped, heard, rung, within] = [0, 0, false, this.withinCafe];
    const [spot, seen] = [new THREE.Vector3(), new THREE.Vector3()];
    f.film = (s) => {
      const t = THREE.MathUtils.clamp(s, 0, w.long);
      w.at(t, spot, seen);
      cafe.chair(w.chair(t));
      this.camera.position.copy(cafe.group.localToWorld(spot));
      seen.applyAxisAngle(UP, facing);
      this.controls.target.copy(this.camera.position).addScaledVector(seen, THREE.MathUtils.lerp(reach, reached, t / w.long));
      this.camera.lookAt(this.controls.target);
      for (; heard < w.noises.length && w.noises[heard]!.at <= t; heard++) sound.furniture(w.noises[heard]!.noise);
      const steps = Math.floor(w.steps(t) + 0.5);
      if (steps > stepped) sound.step();
      stepped = Math.max(stepped, steps);
      // The door makes room for whoever comes near, and falls shut behind them
      cafe.group.worldToLocal(spot);
      const open = 1 - THREE.MathUtils.smootherstep(Math.hypot(spot.x - DOOR_X, spot.z - CAFE_DOOR.z), 1.15, 2.5);
      cafe.door(open);
      if (!rung && open > 0.12) {
        rung = true;
        sound.doorBell();
      }
      if (within !== this.withinCafe) {
        within = this.withinCafe;
        this.hearRoom();
      }
      along?.(t);
    };
  }
  /** Is the camera itself between the walls of the coffee shop? */
  private get withinCafe() {
    if (!this.cafe || this.open?.place.id !== 'coffee-shop') return false;
    const { x, y, z } = this.cafe.group.worldToLocal(this.camera.position.clone());
    return Math.abs(x) < 4.75 && Math.abs(z) < 3.1 && y > 0 && y < 3.6;
  }

  /** Someone orders: to the counter, where the drink is made in front of them, and to the table with it. All of it is one walk. */
  makeDrink(drink: Drink, turn: number, inset: Inset, o: { says(words: string): void; made(): void; done(): void }) {
    const [b, cafe] = [this.open, this.cafe];
    if (!b || !cafe || !this.cafeAt) return;
    const from = this.cafeStop;
    this.insetTo = inset;
    this.cafeAt = 'counter';
    const front = this.inCafe(this.view(b));
    const first = from === 'counter' ? [] : route(from, 'counter', front);
    this.cafeAt = 'seat';
    const v = this.view(b);
    const lens = this.lens;
    const lead = first.reduce((t, m) => t + m.after, 0);
    const recipe = RECIPES[drink];
    const near = this.size.w < this.size.h ? 66 : 44;
    this.carryCup(b, v, [...first, ...shots(drink)], { drink, turn, lead, lens, near, says: o.says, made: o.made, done: o.done, hears: recipe.hears, from: 0 });
  }
  /** For someone who would rather have it now: the drink is ready, and the walk to the table begins. */
  hurryDrink(drink: Drink, turn: number, o: { made(): void; done(): void }) {
    const [b, cafe] = [this.open, this.cafe];
    if (!b || !cafe || this.cafeAt !== 'seat') return;
    const v = this.view(b);
    const last = shots(drink).at(-1)!;
    this.carryCup(b, v, [{ ...last, after: 1.3 }], { drink, turn, lead: 1.3 - RECIPES[drink].long, lens: this.lens, near: this.camera.fov, says: () => {}, made: o.made, done: o.done, hears: [], from: RECIPES[drink].long });
  }
  private carryCup(b: Building, v: { position: THREE.Vector3; target: THREE.Vector3 }, before: Mark[], o: { drink: Drink; turn: number; lead: number; lens: number; near: number; says(words: string): void; made(): void; done(): void; hears: [number, Heard, number][]; from: number }) {
    const cafe = this.cafe!;
    const { long, says } = RECIPES[o.drink];
    const ready = o.lead + long;
    const marks: Mark[] = [
      ...before,
      // It is picked up, and the turn towards the window begins with a small step back
      { after: 0.95, at: [1.36, 1.9, -0.92], see: [1.36, 1.5, -1.9] },
      { after: 1.15, at: [1.2, 1.87, -0.48], see: [-0.6, 1.42, -0.05] },
      ...route('counter', 'seat', this.inCafe(v)),
    ];
    const whole = marks.reduce((t, m) => t + m.after, 0);
    let [said, heard, told, started] = [0, 0, false, false];
    const wide = this.camera.fov;
    this.stroll(b, v, marks, () => {
      cafe.serve(o.drink);
      this.nameCafe();
      o.done();
    }, (s) => {
      const t = s - o.lead;
      if (t < 0) return;
      if (!started) {
        started = true;
        cafe.serve(null);
      }
      if (t <= long + 0.05 || s === o.from) cafe.pour(o.drink, Math.max(t, o.from), o.turn);
      for (; said < says.length && says[said]![0] <= t; said++) o.says(says[said]![1]);
      for (; heard < o.hears.length && o.hears[heard]![0] <= t; heard++) this.o.sound.drink(o.hears[heard]![1], o.hears[heard]![2]);
      if (t < long) return;
      if (!told) {
        told = true;
        cafe.pour(o.drink, long, o.turn);
        o.made();
      }
      const up = THREE.MathUtils.clamp((t - long) / 1.15, 0, 1);
      const down = THREE.MathUtils.clamp((s - (whole - 1.35)) / 1.15, 0, 1);
      cafe.carry(down > 0 ? 1 + THREE.MathUtils.smootherstep(down, 0, 1) : THREE.MathUtils.smootherstep(up, 0, 1));
    }, (s) => {
      // Close to the hands while they work, and wide again for the way
      const close = THREE.MathUtils.smootherstep(s, Math.max(0, o.lead), Math.max(0, o.lead) + 2.6);
      const back = THREE.MathUtils.smootherstep(s, ready + 0.2, ready + 3.4);
      return THREE.MathUtils.lerp(THREE.MathUtils.lerp(wide, o.near, close), o.lens, back);
    });
  }
  /** Takes the drink away, for when someone leaves. */
  clearTable() {
    this.cafe?.serve(null);
    this.cafe?.read(false);
    this.cafe?.fog.breathe(false);
    this.cafe?.dim(0);
    this.drawing = false;
    this.wake();
  }

  /** A sip, or a stir. Says how much is left in the cup afterwards, or nothing if the hands are busy. */
  tasteDrink(how: 'sip' | 'stir') {
    const cafe = this.cafe;
    if (!cafe?.drink || this.flight) return null;
    const level = cafe.drink.level;
    const long = cafe[how]();
    if (!long) return null;
    this.o.sound.drink(how, long);
    if (how === 'stir') this.nameCafe(true);
    this.wake();
    return how === 'sip' ? Math.max(0, level - 0.2) : level;
  }
  /** Breathes on the glass, so that a finger can draw on it. */
  fogWindow(on: boolean) {
    this.cafe?.fog.breathe(on);
    this.drawing = on;
    this.wake();
  }
  wipeWindow() {
    this.cafe?.fog.wipe();
    this.wake();
  }
  /** Where a pointer is on the glass. */
  private onGlass(e: PointerEvent) {
    this.aim(e);
    const hit = this.raycaster.intersectObject(this.cafe!.pane, false)[0];
    this.cafe!.fog.draw(hit?.uv ?? null);
    this.wake();
    if (Math.random() < 0.06) this.o.sound.squeak();
  }
  /** Where the screen of the TV is in the picture, for what plays on it. */
  tvScreen() {
    const cafe = this.cafe!;
    const { x, y, z, w, h } = cafe.tv;
    const v = this.view(this.open!);
    // Where it will be once the camera stands still, not where it is on the way
    const eye = this.camera.clone();
    eye.fov = this.lens;
    eye.position.copy(v.position);
    eye.lookAt(v.target);
    eye.updateMatrixWorld();
    const full = this.size;
    const middle = { x: (this.insetTo.left + full.w - this.insetTo.right) / 2, y: (full.h - this.insetTo.bottom) / 2 };
    eye.clearViewOffset();
    eye.aspect = full.w / full.h;
    eye.updateProjectionMatrix();
    const at = (dz: number, dy: number) => {
      const p = cafe.group.localToWorld(new THREE.Vector3(x - 0.015, y + dy, z + dz)).project(eye);
      return { x: (p.x * full.w) / 2 + middle.x, y: (-p.y * full.h) / 2 + middle.y };
    };
    const corners = [at(-w / 2, h / 2), at(w / 2, h / 2), at(-w / 2, -h / 2), at(w / 2, -h / 2)];
    const [xs, ys] = [corners.map((p) => p.x), corners.map((p) => p.y)];
    return { left: Math.min(...xs), top: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
  }
  holdPaper(on: boolean) {
    this.cafe?.read(on);
    this.o.sound.rustle();
    this.nameCafe(on);
    this.wake();
  }
  /** Puts a record on the player. The needle is down a few seconds later. */
  spinRecord(id: RecordId, at_once = false) {
    this.cafe?.player.put(id, this.lastFrame / 1000, at_once || this.o.reducedMotion);
    this.wake();
  }
  liftNeedle(on: boolean) {
    this.cafe?.player.pause(on);
    this.wake();
  }
  /** The lamps go down a little when it is dark outside. */
  dimCafe(on: boolean) {
    this.cafe?.dim(on ? 1 : 0);
    this.wake();
  }
  get darkOutside() {
    return this.glow > 0.5;
  }
  /** The wind plays with the door. */
  breeze() {
    const cafe = this.cafe;
    if (!cafe || this.flight || !this.cafeAt || this.o.reducedMotion) return;
    this.o.sound.doorBell();
    const from = this.time;
    this.tweens.add((now) => {
      const s = (now - from) / 1000;
      if (this.flight || !this.cafeAt || s > 4) {
        if (!this.flight) cafe.door(0);
        return true;
      }
      cafe.door(0.16 * THREE.MathUtils.smootherstep(s, 0, 0.8) * (1 - THREE.MathUtils.smootherstep(s, 1.2, 3.6)));
      return false;
    });
  }

  /** Names what can be done from the seat, each word right where it happens. */
  private nameCafe(off = false) {
    const [b, cafe] = [this.open, this.cafe];
    if (!cafe || b?.place.id !== 'coffee-shop') return;
    this.thingLabels.forEach((l) => l.el.remove());
    this.thingLabels = [];
    if (off || this.flight || this.cafeAt !== 'seat') return;
    const words: Partial<Record<CafeThing | RecordId, string>> = { window: 'Draw on the glass', paper: 'The Daily Sahan', cup: 'Stir', player: 'Records', tv: 'Smart TV' };
    for (const { id, at } of cafe.spots('seat')) {
      if (id === 'cup' && (cafe.drink!.mixed > 0.9 || cafe.drink!.level < 0.1)) continue;
      const el = this.label('button', this.o.things, words[id]!, () => this.o.onCafe(id === 'cup' ? 'spoon' : (id as CafeThing)));
      el.classList.add('tag--thing', 'tag--cafe');
      this.thingLabels.push({ id, el, at: this.inYard(b, [at.x, at.y, at.z]) });
    }
  }

  /** Rain at the window because someone would like it. Without that it rains when it rains in Sri Lanka. */
  rainAtCafe(on: boolean) {
    this.rainy = on;
    this.wetCafe();
    this.wake();
  }
  get rains() {
    return this.weather.now.rain > 0;
  }
  private wetCafe() {
    const wet = Math.max(this.rainy ? 0.85 : 0, this.weather.now.rain);
    this.cafe?.rain(wet);
    this.o.sound.cafe(this.withinCafe, wet);
  }
  /** What hangs on the notice board. */
  hangNotes(board: Board) {
    this.cafe?.hang(board);
  }
  private trembled = 0;
  private moveCafe(s: number, away: number, still = this.o.reducedMotion) {
    const cafe = this.cafe!;
    if (this.cafeAt && !still && this.train?.visible) {
      // A train that passes the window can be seen in the cup
      const near = 1 - THREE.MathUtils.smoothstep(this.train.position.distanceTo(this.camera.position), 9, 22);
      cafe.shake(near);
      if (near > 0.45 && cafe.drink && !this.flight && s - this.trembled > 1.3) {
        this.trembled = s;
        this.o.sound.tremble();
      }
    }
    if (cafe.move(s, this.glow, away, still)) this.wake();
  }
  /** While nobody touches anything, the view moves as slowly as breathing. */
  private breathe(now: number) {
    if (this.cafeAt !== 'seat' || this.flight || this.o.reducedMotion) return;
    const calm = THREE.MathUtils.smoothstep(now - this.touched, 1500, 9000);
    this.camera.rotateY(Math.sin(now / 5200) * 0.022 * calm);
    this.camera.rotateX(Math.sin(now / 7400) * 0.009 * calm);
  }

  /* ---------- the shop ---------- */

  private shop: Shop | null = null;
  /** Someone is in the shop, or on the way in or out. */
  private inShop = false;
  private held: string | null = null;
  /** What someone looks at on the wall. */
  private reading: Panel | null = null;
  private shopLens = ROOM_LENS;

  private inYard(b: Building, [x, y, z]: readonly [number, number, number]) {
    return new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
  }

  private shopView(b: Building) {
    const tall = this.size.w < this.size.h;
    const facing = b.group.rotation.y;
    this.shop!.arrange(tall);
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    if (!this.inShop) {
      const d = this.distance(tall ? 10.5 : SHOP_VIEW.size[0], tall ? 11 : SHOP_VIEW.size[1]);
      const target = this.inYard(b, SHOP_VIEW.target);
      Object.assign(this.controls, { minDistance: 7, maxDistance: d * 1.6, enablePan: false, maxPolarAngle: 1.5, minAzimuthAngle: facing - 1.1, maxAzimuthAngle: facing + 1.1 });
      return { target, position: new THREE.Vector3(...SHOP_VIEW.from).applyAxisAngle(UP, facing).normalize().multiplyScalar(d).add(target) };
    }
    const [target, position] = [this.inYard(b, tall ? INSIDE.lookTall : INSIDE.look), this.inYard(b, INSIDE.eye)];
    const d = position.distanceTo(target);
    if (this.reading) {
      const { at, w, h } = this.shop!.panel(this.reading);
      const middle = this.inYard(b, [at.x, at.y + h * 0.07, at.z]);
      // As far back as the room allows. If that is not enough, the lens opens a little more
      this.lens = 44;
      // A real page lies on the screen then, so it stays straight
      if (this.reading === 'demo') this.controls.enableRotate = false;
      const far = this.distance(w * 1.08, h * 1.35);
      const away = Math.min(far, 4);
      this.lens = THREE.MathUtils.clamp(2 * THREE.MathUtils.radToDeg(Math.atan((Math.tan(THREE.MathUtils.degToRad(22)) * far) / away)), 44, 84);
      Object.assign(this.controls, { minDistance: away * 0.7, maxDistance: away * 1.1, enablePan: false, minPolarAngle: 1.4, maxPolarAngle: 1.74, minAzimuthAngle: facing - 0.25, maxAzimuthAngle: facing + 0.25 });
      return { target: middle, position: this.inYard(b, [at.x, at.y + h * 0.07, at.z + away]) };
    }
    // The lens opens until everything in the room is in the picture. With a product in hand it stays as it was
    if (this.held) this.lens = this.shopLens;
    else {
      const [w, h] = tall ? [2.95, 4.4] : [7.3, 4.5];
      const { free, size } = this;
      this.lens = this.shopLens = THREE.MathUtils.clamp(2 * THREE.MathUtils.radToDeg(Math.atan((Math.max(w / free.w, h / free.h) * size.h) / 2 / d)), 40, 80);
    }
    Object.assign(this.controls, { minDistance: d * 0.72, maxDistance: d, enablePan: false, minPolarAngle: 1.36, maxPolarAngle: 1.7, minAzimuthAngle: facing - 0.2, maxAzimuthAngle: facing + 0.2 });
    return { target, position };
  }

  /** Over the pavement and through the door, whose bell rings. `done` says whether it got there. */
  enterShop(inset: Inset, done: (inside: boolean) => void) {
    const [b, shop] = [this.open, this.shop];
    if (!shop || b?.place.id !== 'shop' || this.inShop) return done(false);
    this.insetTo = inset;
    this.inShop = true;
    const v = this.view(b);
    const here = () => {
      this.hearRoom();
      this.nameShop();
      done(true);
    };
    this.thingLabels.forEach((l) => l.el.remove());
    this.thingLabels = [];
    if (this.o.reducedMotion) {
      this.o.sound.doorBell();
      return this.fly(v.position, v.target, 0, here);
    }
    const way = new THREE.CatmullRomCurve3([this.camera.position.clone(), ...WAY_IN.map((p) => this.inYard(b, p)), v.position.clone()], false, 'centripetal');
    this.walkShop(way, v, 5, 1.9, here);
  }

  /** Back to the street, the same way. */
  leaveShop(inset: Inset) {
    const [b, shop] = [this.open, this.shop];
    if (!shop || b?.place.id !== 'shop' || !this.inShop) return;
    this.holdProduct(null);
    this.insetTo = inset;
    this.inShop = false;
    this.reading = null;
    this.nameShop();
    const v = this.view(b);
    if (this.o.reducedMotion) {
      this.hearRoom();
      return this.fly(v.position, v.target, 0);
    }
    const way = new THREE.CatmullRomCurve3([this.camera.position.clone(), ...[...WAY_IN].reverse().map((p) => this.inYard(b, p)), v.position.clone()], false, 'centripetal');
    this.walkShop(way, v, 4.4, 0, () => this.hearRoom());
  }

  private walkShop(way: THREE.CatmullRomCurve3, v: { position: THREE.Vector3; target: THREE.Vector3 }, long: number, opens: number, done: () => void) {
    const shop = this.shop!;
    this.fly(v.position, v.target, long * 1000, () => {
      shop.door(0);
      done();
    }, true);
    const f = this.flight!;
    f.cut = () => shop.door(0);
    let rung = false;
    f.film = (s) => {
      const k = ease(THREE.MathUtils.clamp(s / long, 0, 1));
      way.getPointAt(k, this.camera.position);
      this.controls.target.lerpVectors(f.targetFrom, f.targetTo, ease(THREE.MathUtils.clamp(s / (long * 0.7), 0, 1)));
      this.camera.lookAt(this.controls.target);
      shop.door(THREE.MathUtils.smootherstep(s, opens, opens + 1) * (1 - THREE.MathUtils.smootherstep(s, long - 0.7, long)));
      if (!rung && s > opens + 0.2) {
        rung = true;
        shop.ring();
        this.o.sound.doorBell();
      }
      this.renderer.shadowMap.needsUpdate = true;
    };
  }

  /** Names what can be clicked at the shop now: its door, or everything on the shelf. */
  private nameShop() {
    this.thingLabels.forEach((l) => l.el.remove());
    this.thingLabels = [];
    const [b, shop] = [this.open, this.shop];
    if (!shop || b?.place.id !== 'shop') return;
    const add = (id: string, words: string, at: THREE.Vector3, gold: boolean, what: ShopHit) => {
      const el = this.label('button', this.o.things, words, () => this.o.onShop(what));
      el.classList.add('tag--thing');
      el.classList.toggle('tag--door', gold);
      el.dataset.goods = id;
      this.thingLabels.push({ id, el, at });
    };
    if (!this.inShop) return add('door', 'Go in', this.inYard(b, [0, 2.1, 3.3]), true, 'door');
    for (const { id, at } of shop.spots()) {
      const product = this.o.goods.products.find((g) => g.id === id)?.name;
      const words = product ?? { demo: 'See your own website', steps: 'More about the steps', always: 'More about these', bell: 'Ring for a quote' }[id]!;
      add(id, words, this.inYard(b, [at.x, at.y, at.z]), id === 'demo', product ? { product: id } : (id as Panel | 'bell'));
    }
  }

  /** Takes a product off the shelf and brings it close, or puts it back. */
  holdProduct(id: string | null, inset = this.insetTo) {
    const [b, shop] = [this.open, this.shop];
    if (!shop || b?.place.id !== 'shop') return;
    this.insetTo = inset;
    this.held = id;
    this.reading = null;
    const v = this.view(b);
    // As near as the free part of the screen allows
    const perPixel = (2 * Math.tan(THREE.MathUtils.degToRad(this.lens / 2))) / this.size.h;
    const away = 2.3;
    const size = THREE.MathUtils.clamp(perPixel * away * Math.min((this.free.w - 40) / 2.45, (this.free.h - 120) / 2.05), 0.3, 1);
    const eye = new THREE.Vector3(...INSIDE.eye);
    const way = new THREE.Vector3(...(this.size.w < this.size.h ? INSIDE.lookTall : INSIDE.look)).sub(eye).normalize();
    // Its middle goes to the middle of what is left under the header
    shop.lift(id, eye.addScaledVector(way, away).add(new THREE.Vector3(0, -0.78 * size - 34 * perPixel * away, 0)), size);
    if (this.inShop) this.fly(v.position, v.target, 1100, undefined, true);
  }

  /** Goes up to something on the wall. */
  readPanel(id: Panel, inset: Inset) {
    const b = this.open;
    if (!this.shop || b?.place.id !== 'shop' || !this.inShop) return;
    this.shop.lift(null);
    this.held = null;
    this.reading = id;
    this.insetTo = inset;
    const v = this.view(b);
    this.fly(v.position, v.target, 1300, undefined, true);
  }

  private onScreen = '';
  private findScreen() {
    const b = this.open;
    let at: { x: number; y: number; w: number } | null = null;
    if (this.reading === 'demo' && !this.flight && this.shop && b) {
      const { at: p, w, h } = this.shop.panel('demo');
      const [left, right] = [-1, 1].map((side) => this.inYard(b, [p.x + (side * w) / 2, p.y + h / 2, p.z + 0.045]).project(this.camera));
      at = { x: ((left!.x + 1) / 2) * this.size.w, y: ((1 - left!.y) / 2) * this.size.h, w: ((right!.x - left!.x) / 2) * this.size.w };
    }
    const now = at ? [at.x, at.y, at.w].map((v) => v.toFixed(1)).join() : '';
    if (now === this.onScreen) return;
    this.onScreen = now;
    this.o.onShopScreen(at);
  }

  /** Shows the sample website for another kind of business. */
  sampleSite(kind: string) {
    this.shop?.kind(kind);
  }

  suggestProduct(id: string | null) {
    this.shop?.suggest(id);
    this.thingLabels.forEach((l) => l.el.classList.toggle('is-hot', !!id && l.id === id));
    this.wake();
  }

  /** Writes a name on the things in the shop. It stays on this page. */
  nameOnProducts(words: string) {
    this.shop?.name(words);
    this.renderer.shadowMap.needsUpdate = true;
  }

  /** From over the water, with the ships in front and the city behind them. */
  private harbourView(b: Building) {
    const tall = this.size.w < this.size.h;
    const at = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y);
    const target = at(tall ? -7 : -1.5, 1, tall ? 10 : 9).add(b.group.position);
    const d = tall ? this.distance(33, 40) : this.distance(60, 28);
    Object.assign(this.controls, { minDistance: 10, maxDistance: d * 1.5, enablePan: false, maxPolarAngle: 1.42 });
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    return { target, position: at(tall ? 0.42 : 0.5, 0.4, 1).normalize().multiplyScalar(d).add(target) };
  }

  /** Down at the water it looks wider, so the whole submarine is in the picture. */
  private seaLens = () => (this.size.w < this.size.h ? 62 : 44);

  /** The submarine casts off and goes under, and the camera follows it down to the water. `done` says whether it got there, or someone went elsewhere first. */
  dive(done: (under: boolean) => void) {
    const [b, port] = [this.open, this.port];
    if (!port || b?.place.id !== 'harbour' || this.o.reducedMotion) return done(true);
    const v = this.view(b);
    this.fly(v.position, v.target, 11600, () => done(true), true);
    const f = this.flight!;
    f.cut = () => {
      port.dive = null;
      done(false);
    };
    f.lensTo = this.seaLens();
    const [behind, ahead] = [new THREE.Vector3(), new THREE.Vector3()];
    port.visited = true;
    f.film = (s) => {
      // Away on a trip of its own: it comes home first
      if (s > 1.9 && port.trips.away) {
        f.start = this.time - 1900;
        s = 1.9;
      }
      port.dive = s > 2 ? s - 2 : null;
      const sub = port.submarine.position;
      // From the side at first, then into its wake and down to the waves
      const k = THREE.MathUtils.smootherstep(s, 2, 10);
      const way = port.submarine.rotation.y;
      behind.set(THREE.MathUtils.lerp(8, 3.6, k), 0, THREE.MathUtils.lerp(1.5, -10, k)).applyAxisAngle(UP, way).add(sub);
      behind.y = THREE.MathUtils.lerp(2.4, -1.2, THREE.MathUtils.smootherstep(s, 3, 12));
      ahead.set(0, 0, THREE.MathUtils.lerp(-0.5, 3, k)).applyAxisAngle(UP, way).add(sub);
      ahead.y = THREE.MathUtils.lerp(-1.1, -1.6, k);
      port.group.localToWorld(behind);
      port.group.localToWorld(ahead);
      const near = ease(Math.min(1, s / 4));
      this.camera.position.lerpVectors(f.from, behind, near);
      this.controls.target.lerpVectors(f.targetFrom, ahead, near);
      this.camera.lookAt(this.controls.target);
    };
  }

  /** Sends the Sentinel out on its patrol. Says what happens. */
  sendShip() {
    const patrol = this.port?.patrol;
    if (!patrol) return '';
    this.wake();
    const { doing } = patrol;
    if (doing === 'docked') {
      patrol.sent = true;
      patrol.docked = 200;
      this.o.sound.horn();
      return 'Orders received. The Sentinel leaves as soon as the way out is free.';
    }
    const minutes = Math.max(1, Math.round(patrol.back / 60));
    return doing === 'leaving' ? 'The Sentinel is on its way out.' : doing === 'waiting' || doing === 'returning' ? 'The Sentinel is coming in.' : `The Sentinel is out on patrol. It is back in about ${minutes === 1 ? 'a minute' : `${minutes} minutes`}.`;
  }

  /** It comes up again beside the pier, and the camera goes back to where the whole harbour can be seen. */
  resurface() {
    const [b, port] = [this.open, this.port];
    if (!port) return;
    port.dive = null;
    if (b?.place.id !== 'harbour' || this.o.reducedMotion) return;
    const v = this.view(b);
    const from = port.group.localToWorld(new THREE.Vector3(SUB.x + 8, -0.7, SUB.z + 11));
    const at = port.group.localToWorld(new THREE.Vector3(SUB.x, -1, SUB.z + 1));
    this.camera.position.copy(from);
    this.controls.target.copy(at);
    port.rise = 0;
    this.camera.fov = this.seaLens();
    this.fly(v.position, v.target, 10500, () => (port.rise = null), true);
    const f = this.flight!;
    f.cut = () => (port.rise = null);
    f.film = (s) => {
      port.rise = Math.min(RISE, s);
      const k = ease(THREE.MathUtils.clamp((s - 3.6) / 6.9, 0, 1));
      this.camera.position.lerpVectors(from, f.to, k);
      this.camera.position.y += Math.sin(k * Math.PI) * 1.5;
      this.controls.target.lerpVectors(at, f.targetTo, k);
      this.camera.lookAt(this.controls.target);
    };
  }

  /**
   * The lock says yes: the wheel turns, the lid opens, and the camera rises over the hole, looks down and lets go.
   * It hangs there until the lair is `ready`. `near` runs while it still falls, so the lair can take over in the
   * middle of the move, and `done` says whether it got there.
   */
  goDown({ ready, near, done }: { ready(): boolean; near(): void; done(under: boolean): void }) {
    const [b, hatch] = [this.open, this.hatch];
    if (!hatch || b?.place.id !== 'secret-lair') return done(false);
    if (this.o.reducedMotion) return done(true);
    const spot = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
    const { above, stop, start, long, over: handover } = WAY_DOWN;
    // The shaft comes to the middle of the screen, where the lair has it
    this.keptInset ??= this.insetTo;
    this.insetTo = { left: 0, right: 0, bottom: 0 };
    this.fly(spot(0, stop, 0), spot(0, -6, 0), long * 1000, () => done(true), true);
    const f = this.flight!;
    let told = false;
    f.cut = () => {
      hatch.open(0, 0);
      this.keptInset = null;
      if (!told) done(false);
    };
    f.lensTo = 58;
    const look = new THREE.Matrix4();
    const first = new THREE.Quaternion().setFromRotationMatrix(look.lookAt(f.from, f.targetFrom, UP));
    // Straight down, with the hinge at the top of the picture
    const last = new THREE.Quaternion().setFromRotationMatrix(look.lookAt(spot(0, 1, 0), spot(0, 0, 0), new THREE.Vector3(0, 0, -1).applyAxisAngle(UP, b.group.rotation.y)));
    const top = spot(0, above, 0);
    f.film = (s) => {
      if (s > start && !told && !ready()) {
        f.start = this.time - start * 1000;
        s = start;
      }
      hatch.open(ease(THREE.MathUtils.clamp((s - 0.1) / 1.6, 0, 1)), ease(THREE.MathUtils.clamp((s - 1.1) / 1.9, 0, 1)));
      const k = ease(THREE.MathUtils.clamp((s - 0.5) / (start + 0.2 - 0.5), 0, 1));
      this.camera.position.lerpVectors(f.from, top, k);
      this.camera.position.y += Math.sin(k * Math.PI) * 0.8;
      this.camera.quaternion.slerpQuaternions(first, last, k);
      const fall = Math.max(0, s - start);
      this.camera.position.y = Math.max(b.group.position.y + stop, this.camera.position.y - 0.5 * WAY_DOWN.pull * fall * fall);
      hatch.dim(THREE.MathUtils.smoothstep(s, start, long));
      this.camera.getWorldDirection(this.controls.target).multiplyScalar(5).add(this.camera.position);
      this.renderer.shadowMap.needsUpdate = s < 3.2;
      if (s >= handover && !told) {
        told = true;
        near();
      }
    };
  }

  private keptInset: City['insetTo'] | null = null;

  /** Out of the hatch again, which closes behind them. */
  comeUp() {
    const [b, hatch] = [this.open, this.hatch];
    if (!hatch) return;
    if (this.keptInset) this.insetTo = this.keptInset;
    this.keptInset = null;
    hatch.lamp('wait');
    hatch.dim(0);
    hatch.open(0, 0);
    if (b?.place.id !== 'secret-lair' || this.o.reducedMotion) return;
    const spot = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
    const v = this.view(b);
    this.camera.position.copy(spot(0, 1.7, 0.5));
    this.controls.target.copy(spot(0, 2.2, -3));
    this.camera.fov = 58;
    hatch.open(1, 1);
    this.fly(v.position, v.target, 4200, undefined, true);
    this.flight!.cut = () => hatch.open(0, 0);
    this.flight!.film = (s) => {
      const f = this.flight!;
      const k = ease(THREE.MathUtils.clamp(s / 4.2, 0, 1));
      hatch.open(1 - ease(THREE.MathUtils.clamp((s - 3.2) / 1, 0, 1)), 1 - ease(THREE.MathUtils.clamp((s - 1.6) / 1.7, 0, 1)));
      this.camera.position.lerpVectors(f.from, f.to, k);
      this.camera.position.y += Math.sin(k * Math.PI) * 1.4;
      this.controls.target.lerpVectors(f.targetFrom, f.targetTo, ease(THREE.MathUtils.clamp(s / 3, 0, 1)));
      this.camera.lookAt(this.controls.target);
      this.renderer.shadowMap.needsUpdate = true;
    };
  }

  /** To the ticket window, where a ticket for a film comes out. Without a film, back to where the whole front can be seen. */
  buyTicket(film: string | null, inset: Inset) {
    const [b, cinema] = [this.open, this.cinema];
    if (!cinema || b?.place.id !== 'cinema') return;
    this.insetTo = inset;
    this.atBooth = !!film;
    cinema.pick(film);
    cinema.doors(0);
    cinema.ticket(0);
    const v = this.view(b);
    this.fly(v.position, v.target, 2100, undefined, true);
    if (!film) return;
    const began = this.time;
    this.tweens.add((now) => {
      if (!this.atBooth || this.open !== b) {
        cinema.ticket(0);
        return false;
      }
      // Out of the slot in little steps, as a printer does it
      const t = this.o.reducedMotion ? 1 : THREE.MathUtils.clamp((now - began - 1300) / 1100, 0, 1);
      cinema.ticket(Math.floor(t * 9) / 9);
      return t < 1;
    });
  }

  /** Over the red carpet and through the doors. The hall takes over in the dark: `near` runs just before, and `done` says whether it got there. */
  enterCinema({ ready, near, done }: { ready(): boolean; near(): void; done(inside: boolean): void }) {
    const [b, cinema] = [this.open, this.cinema];
    if (!cinema || b?.place.id !== 'cinema') return done(false);
    if (this.o.reducedMotion) return done(true);
    const spot = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
    this.keptInset = this.insetTo;
    this.insetTo = { left: 0, right: 0, bottom: 0 };
    const way = new THREE.CatmullRomCurve3([this.camera.position.clone(), spot(1.1, 1.75, 8.4), spot(0.12, 1.7, 6.6), spot(0, 1.62, 4.6), spot(0, 1.6, 3.45)], false, 'centripetal');
    const long = 5.2;
    const over = 4.45;
    this.fly(spot(0, 1.6, 3.45), spot(0, 1.55, -4), long * 1000, () => done(true), true);
    const f = this.flight!;
    let told = false;
    f.cut = () => {
      this.leaveDoors();
      if (!told) done(false);
    };
    f.lensTo = 46;
    const look = new THREE.Vector3();
    f.film = (s) => {
      // It waits outside the doors until the hall is built
      if (s > 2.6 && !told && !ready()) {
        f.start = this.time - 2600;
        s = 2.6;
      }
      cinema.doors(ease(THREE.MathUtils.clamp((s - 1.5) / 1.9, 0, 1)));
      const k = THREE.MathUtils.clamp(s / long, 0, 1);
      way.getPointAt(k * k * (3 - 2 * k) * 0.35 + k * 0.65 - Math.sin(k * Math.PI * 2) * 0.02, this.camera.position);
      look.lerpVectors(f.targetFrom, f.targetTo, ease(Math.min(1, s / 2.3)));
      this.controls.target.copy(look);
      this.camera.lookAt(look);
      this.renderer.shadowMap.needsUpdate = s > 1.4 && s < 3.6;
      if (s >= over && !told) {
        told = true;
        near();
      }
    };
  }

  private leaveDoors() {
    this.cinema?.doors(0);
    this.cinema?.ticket(0);
    this.cinema?.pick(null);
    this.atBooth = false;
    if (this.keptInset) this.insetTo = this.keptInset;
    this.keptInset = null;
  }

  /** Out on the street again, with the doors closing behind them. */
  outOfCinema(inset: Inset) {
    const [b, cinema] = [this.open, this.cinema];
    if (!cinema || b?.place.id !== 'cinema') return;
    this.leaveDoors();
    this.insetTo = inset;
    const spot = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
    const v = this.view(b);
    if (this.o.reducedMotion) return this.fly(v.position, v.target, 0);
    this.camera.position.copy(spot(0, 1.7, 5.6));
    this.controls.target.copy(spot(0, 2.2, 0));
    this.fly(v.position, v.target, 4200, undefined, true);
    const f = this.flight!;
    f.lens = 46;
    f.cut = () => cinema.doors(0);
    f.film = (s) => {
      const k = ease(THREE.MathUtils.clamp(s / 4.2, 0, 1));
      cinema.doors(1 - ease(THREE.MathUtils.clamp((s - 0.4) / 1.7, 0, 1)));
      this.camera.position.lerpVectors(f.from, f.to, k);
      this.controls.target.lerpVectors(f.targetFrom, f.targetTo, k);
      this.camera.lookAt(this.controls.target);
      this.renderer.shadowMap.needsUpdate = s < 2.4;
    };
  }

  /** The alarm goes, the dish looks up, and the camera walks to the hut as its door slides away. The control room takes over in the dark behind it. */
  enterSignal({ ready, near, done }: { ready(): boolean; near(): void; done(inside: boolean): void }) {
    const [b, signal] = [this.open, this.signal];
    if (!signal || b?.place.id !== 'signal-tower') return done(false);
    if (this.o.reducedMotion) return done(true);
    const spot = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
    this.keptInset = this.insetTo;
    this.insetTo = { left: 0, right: 0, bottom: 0 };
    const { x, front } = DOOR;
    // First a look up at the dish, then round to the path and through the door
    const way = new THREE.CatmullRomCurve3([this.camera.position.clone(), spot(4.6, 3.4, 11.5), spot(x + 1.1, 2.1, front + 5.2), spot(x + 0.1, 1.72, front + 2.4), spot(x, 1.6, front - 1.5)], false, 'centripetal');
    const [long, over, wait] = [7.4, 6.55, 4.3];
    this.fly(spot(x, 1.6, front - 1.5), spot(x, 1.55, front - 6), long * 1000, () => done(true), true);
    const f = this.flight!;
    let told = false;
    f.cut = () => {
      this.leaveSignal();
      if (!told) done(false);
    };
    f.lensTo = 50;
    const [look, dish, door] = [new THREE.Vector3(), spot(3.2, 4.4, 2.6), spot(x, 1.55, front - 6)];
    f.film = (s) => {
      if (s > wait && !told && !ready()) {
        f.start = this.time - wait * 1000;
        s = wait;
      }
      signal.alarm(THREE.MathUtils.smoothstep(s, 0.2, 1.1));
      signal.door(ease(THREE.MathUtils.clamp((s - 3) / 1.7, 0, 1)));
      const k = THREE.MathUtils.clamp(s / long, 0, 1);
      way.getPointAt(THREE.MathUtils.lerp(k, k * k * (3 - 2 * k), 0.75), this.camera.position);
      look.lerpVectors(f.targetFrom, dish, ease(THREE.MathUtils.clamp(s / 2, 0, 1))).lerp(door, ease(THREE.MathUtils.clamp((s - 1.5) / 3, 0, 1)));
      this.controls.target.copy(look);
      this.camera.lookAt(look);
      this.renderer.shadowMap.needsUpdate = s > 2.9 && s < 5;
      if (s >= over && !told) {
        told = true;
        near();
      }
    };
  }

  private leaveSignal() {
    this.signal?.door(0);
    this.signal?.alarm(0);
    if (this.keptInset) this.insetTo = this.keptInset;
    this.keptInset = null;
  }

  /** Out of the hut again, and its door closes. */
  outOfSignal(inset: Inset) {
    const [b, signal] = [this.open, this.signal];
    if (!signal || b?.place.id !== 'signal-tower') return;
    this.leaveSignal();
    this.insetTo = inset;
    const spot = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(UP, b.group.rotation.y).add(b.group.position);
    const v = this.view(b);
    if (this.o.reducedMotion) return this.fly(v.position, v.target, 0);
    this.camera.position.copy(spot(DOOR.x, 1.7, DOOR.front + 1.6));
    this.controls.target.copy(spot(DOOR.x + 1, 2.3, DOOR.front - 4));
    this.fly(v.position, v.target, 4400, undefined, true);
    const f = this.flight!;
    f.lens = 50;
    f.cut = () => signal.door(0);
    f.film = (s) => {
      const k = ease(THREE.MathUtils.clamp(s / 4.4, 0, 1));
      signal.door(1 - ease(THREE.MathUtils.clamp((s - 0.4) / 1.7, 0, 1)));
      this.camera.position.lerpVectors(f.from, f.to, k);
      this.controls.target.lerpVectors(f.targetFrom, f.targetTo, k);
      this.camera.lookAt(this.controls.target);
      this.renderer.shadowMap.needsUpdate = s < 2.4;
    };
  }

  /* ---------- the satellite looks down ---------- */

  private watching: Guest | null = null;
  private timeBefore: TimeMode = 'live';
  /** The satellite's camera takes over. `make` builds it from what the city lends to it. */
  watch<T extends Guest>(make: (world: World) => T): T {
    if (this.watching) return this.watching as T;
    const { santa } = this.christmas ?? { santa: null };
    this.timeBefore = this.mode;
    this.pointed = null;
    this.setHover(null);
    const cut = this.flight?.cut;
    this.flight = null;
    cut?.();
    this.controls.enabled = false;
    this.fading.clear();
    this.buildings.forEach((b) => {
      b.body.opacity = b.glass.opacity = 1;
      b.group.visible = !b.place.nightOnly || isDark(this.hour);
    });
    const guest = make({
      scene: this.scene, renderer: this.renderer, near: { camera: this.camera, target: this.controls.target },
      buildings: [...this.buildings.values()].map(({ place, group, height }) => ({ place, group, height, reach: reachOf(place.id) })),
      port: this.port, fleet: this.fleet, hatch: this.hatch, santa, train: this.train, car: this.car.group, still: this.o.reducedMotion,
      size: () => this.size, time: (mode) => this.setTime(mode), dark: () => this.glow,
    });
    this.watching = guest;
    this.applyGlow();
    return guest;
  }
  /** The city's own camera is back where it was. */
  unwatch() {
    if (!this.watching) return;
    this.watching.stop();
    this.watching = null;
    this.controls.enabled = true;
    if (this.mode !== this.timeBefore) this.setTime(this.timeBefore);
    const v = this.goal();
    this.fly(v.position, v.target, 0);
    this.camera.fov = this.lens;
    this.applyInset();
    this.applyGlow();
    if (this.open) this.clearSight(this.open, v);
  }

  /** The lamp on the keypad's post. */
  lockLamp(state: 'wait' | 'wrong' | 'right') {
    this.hatch?.lamp(state);
    this.wake();
  }

  /** Straight in front of a photo, close enough for it to fill the space above its caption. */
  private pictureView(print: THREE.Mesh<THREE.PlaneGeometry>) {
    print.updateWorldMatrix(true, false);
    const target = print.getWorldPosition(new THREE.Vector3());
    const size = print.getWorldScale(new THREE.Vector3());
    const ahead = print.getWorldDirection(new THREE.Vector3());
    const { width, height } = print.geometry.parameters;
    this.lens = ROOM_LENS;
    const d = this.distance(width * size.x * 1.16, height * size.y * 1.38);
    this.controls.minAzimuthAngle = -Infinity;
    this.controls.maxAzimuthAngle = Infinity;
    this.controls.maxPolarAngle = Math.PI / 2;
    this.controls.minDistance = d * 0.6;
    this.controls.maxDistance = d * 1.05;
    this.controls.enablePan = false;
    return { target, position: ahead.multiplyScalar(d).add(target) };
  }

  /** The house seen from the garden gate, one of its rooms, or one thing in it. */
  private houseView(b: Building) {
    const { view } = b.room!.entry!;
    const room = this.roomIn ? b.room!.rooms.get(this.roomIn) : null;
    const thing = this.focused ? b.room!.things.get(this.focused) : null;
    const spot = room ? room.centre.clone() : new THREE.Vector3(...view.target);
    if (thing) spot.lerp(thing.centre, room ? 0.75 : 1);
    const target = this.inRoom(b, spot);
    this.lens = room ? ROOM_LENS : LENS;
    // On a tall screen the camera stays closer with a wider lens, so the room fills the picture and the street stays out of it
    const tall = room && this.size.w < this.size.h;
    if (tall) this.lens = 70;
    const d = thing && !room ? this.distance(3.4, 2.5) : (tall ? 3.7 : room ? this.distance(...(view.room ?? [5.7, 3.5])) : this.distance(...view.size)) * (thing ? (view.close ?? 0.72) : 1);
    // There, the kitchen is seen from the side, or its stairs would be out of the picture
    const aside = tall && this.roomIn === 'kitchen';
    if (aside && !thing) target.add(new THREE.Vector3(-0.42, 0.1, 0).applyAxisAngle(UP, b.group.rotation.y));
    const dir = room ? new THREE.Vector3(aside ? 0.44 : 0.1, 0.13, 1) : thing ? new THREE.Vector3(0.12, 0.42, 1) : new THREE.Vector3(...view.from);
    this.controls.minDistance = Math.min(2.5, d * 0.5);
    this.controls.maxDistance = d * (room ? 1.1 : 1.35);
    // Looking around a room stops before the camera would pass through a side wall, or behind the kitchen stairs. The terrace has no walls.
    const swing = this.roomIn === 'terrace' ? 0.75 : Math.min(0.75, Math.asin(Math.min(1, 1.9 / d)));
    const ahead = b.group.rotation.y + (thing?.look ?? 0);
    if (room) [this.controls.minAzimuthAngle, this.controls.maxAzimuthAngle] = [ahead - (this.roomIn === 'kitchen' ? 0.15 : swing), ahead + swing];
    this.controls.maxPolarAngle = room ? 1.5 : 1.42;
    this.controls.enablePan = false;
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    dir.applyAxisAngle(UP, ahead);
    return { target, position: dir.normalize().multiplyScalar(d).add(target) };
  }

  /** Up the garden path, through the front door and into the first room. */
  private walkIn(b: Building) {
    const { gate, in: way } = b.room!.entry!;
    const spot = (at: [number, number, number]) => this.inRoom(b, new THREE.Vector3(...at));
    const trip = ++this.trip;
    const here = () => this.open === b && this.trip === trip;
    const arrive = () => {
      if (!here()) return;
      this.opening = false;
      this.justIn = true;
      this.o.onRoom(b.place.rooms[0]!.id);
      // The page may already be showing the room, after a click on the door
      if (this.justIn) this.enterRoom(b.place.rooms[0]!.id, this.insetTo);
      this.turnDoor(b, false, 0);
    };
    if (this.o.reducedMotion) return arrive();
    this.opening = true;
    this.lens = LENS;
    const high = this.camera.position.y > 45;
    this.fly(spot(gate.at), spot(gate.look), gate.over && high ? 3600 : 2600, () => {
      if (!here()) return;
      this.lens = ROOM_LENS;
      if (!Array.isArray(way)) {
        this.turnDoor(b, true, 1400, 300);
        return this.fly(spot(way.at), spot(way.look), 3200, arrive, true);
      }
      const [x, y, z, turn] = way.at(-1)!;
      const ahead = new THREE.Vector3(0, 0, -4).applyAxisAngle(UP, THREE.MathUtils.degToRad(turn));
      this.walkAlong(b, way.slice(0, -1), { position: spot([x, y, z]), target: spot([x + ahead.x, y, z + ahead.z]) }, 9500, arrive);
      // The door opens as they come up the steps
      this.turnDoor(b, true, 1400, this.flight!.ms * 0.58);
    });
    // Over the roofs in between, and down in front of the gate
    if (gate.over && high && this.flight) [this.flight.aside, this.flight.lift] = gate.over;
  }

  /** Out through the front door, which closes behind them. */
  private walkOut(b: Building, from: string) {
    const trip = ++this.trip;
    this.opening = true;
    this.turnDoor(b, true, 0);
    this.walkTo(b, from, null, () => {
      if (this.trip !== trip) return;
      this.opening = false;
    });
    const length = this.flight!.ms;
    this.turnDoor(b, false, 1300, length * 0.72);
  }

  /** Swings the front door open or shut, after a wait. */
  private turnDoor(b: Building, open: boolean, ms: number, wait = 0) {
    const doors = b.moving.filter((part) => part.door).map(({ object, swing }) => ({ object, from: object.rotation.y, to: open ? swing : 0 }));
    const { trip } = this;
    const began = this.time;
    if (!ms) return doors.forEach((d) => (d.object.rotation.y = d.to));
    this.tweens.add((now) => {
      if (this.trip !== trip) return false;
      const t = THREE.MathUtils.clamp((now - began - wait) / ms, 0, 1);
      doors.forEach((d) => (d.object.rotation.y = THREE.MathUtils.lerp(d.from, d.to, ease(t))));
      return t < 1;
    });
  }

  /** Goes into a room of the house, or back outside. */
  enterRoom(id: string | null, inset: Inset) {
    const b = this.open;
    if (!b?.room?.rooms.size) return;
    const from = this.roomIn;
    this.insetTo = inset;
    this.o.canvas.style.cursor = '';
    if (id && !from && !this.justIn) return this.walkIn(b);
    this.justIn = false;
    this.roomIn = id;
    this.focused = this.picture = null;
    this.hearRoom();
    this.nameThings(b);
    if (from && !id && !this.o.reducedMotion) return this.walkOut(b, from);
    if (from && id) return this.walkTo(b, from, id);
    if (!id) {
      this.trip++;
      this.opening = false;
      this.turnDoor(b, false, 0);
    }
    const v = this.view(b);
    this.fly(v.position, v.target, 1900, undefined, true);
  }

  private hearRoom() {
    this.o.sound.place(this.roomIn === 'terrace' ? 'open' : this.roomIn || this.inShop || this.withinCafe ? 'in' : 'out', !!this.roomIn);
    this.wetCafe();
  }

  /** Turns a spot in a room into a spot in the city. */
  private inRoom(b: Building, spot: THREE.Vector3) {
    return spot.clone().applyAxisAngle(UP, b.group.rotation.y).add(b.room!.group.position);
  }

  /** Where the camera belongs for what is open now. */
  private goal() {
    return this.open ? this.view(this.open) : { position: this.overview(), target: this.middle };
  }

  /** The tour on the bus. `turned` is set once someone looks round by themselves, and `seat` is the view from the front seat. */
  private ride: { since: number; at: THREE.Vector3; turned: boolean; seat: boolean } | null = null;

  /** Gets on the bus. The camera goes along until `getOff`, or until it flies anywhere else. */
  getOn(inset: Inset) {
    this.closeRoom();
    this.leaveCar();
    this.flight?.cut?.();
    this.flight = null;
    this.following = null;
    this.setHover(null);
    this.insetTo = inset;
    this.controls.enabled = true;
    this.controls.minDistance = 7;
    this.controls.maxDistance = 46;
    this.ride = { since: this.time, at: this.bus.group.localToWorld(new THREE.Vector3(...BUS_MIDDLE)), turned: false, seat: false };
    this.bus.riding = true;
    this.bus.onStop = () => this.o.onRide(this.riding!);
    this.wake();
  }

  private getOff() {
    if (!this.ride) return;
    if (this.ride.seat) this.takeSeat(false);
    this.ride = null;
    this.bus.riding = false;
    this.bus.onStop = null;
    this.controls.enabled = true;
    this.o.onRide(null);
  }

  /** The stop the bus stands at, or the next one, while someone is on the tour. */
  get riding() {
    const { stop, standing } = this.bus.now;
    return this.ride && { place: STOPS[stop]!.place, standing };
  }

  /** Looks out of the front window, or from outside again. */
  takeSeat(seat: boolean) {
    if (!this.ride) return;
    Object.assign(this.ride, { seat, turned: false, since: this.time });
    this.controls.enabled = !seat;
    this.wake();
  }

  /** Goes along with the bus. On the way the camera is behind it. At a stop it swings round, so the place is in the picture. */
  private stepRide(ms: number) {
    const r = this.ride;
    if (!r || this.flight) return;
    this.wake();
    const at = this.bus.group.localToWorld(new THREE.Vector3(...BUS_MIDDLE));
    const ahead = new THREE.Vector3(0, 0, 1).applyQuaternion(this.bus.group.quaternion);
    const go = THREE.MathUtils.smoothstep(this.time - r.since, 0, 2600);
    const [t, eye] = [this.controls.target, this.camera.position];
    const share = Math.min(1, ms / 260);
    for (const side of ['left', 'right', 'bottom'] as const) this.inset[side] += (this.insetTo[side] - this.inset[side]) * share;
    this.applyInset();
    if (r.seat) {
      const pull = 1 - Math.exp((-ms / 1000) * (1 + go * 14));
      eye.lerp(this.bus.group.localToWorld(new THREE.Vector3(0.1, 1.95, 4.62)), pull);
      t.lerp(at.clone().addScaledVector(ahead, 16).setY(1.1), pull);
      this.camera.lookAt(t);
      return;
    }
    // The bus's own movement is taken over at once, so it never drags behind
    const own = at.clone().sub(r.at).multiplyScalar(go);
    r.at.copy(at);
    const pull = 1 - Math.exp((-ms / 1000) * (0.7 + go * 4));
    const place = this.buildings.get(STOPS[this.bus.now.stop]!.place)!.group.position;
    const to = place.clone().sub(at).setY(0);
    const near = 1 - THREE.MathUtils.smoothstep(this.bus.left, 3, 18);
    // At a stop the picture reaches from the bus to the place
    const aim = at.clone().addScaledVector(to.clone().normalize(), r.turned ? 0 : near * Math.min(8, to.length() * 0.42));
    const step = aim.sub(t).sub(own).multiplyScalar(pull).add(own);
    t.add(step);
    eye.add(step);
    if (r.turned) return void this.controls.update();
    const way = ahead.clone().multiplyScalar(-1).lerp(to.normalize().multiplyScalar(-1), near * 0.75).normalize();
    const wish = new THREE.Spherical().setFromVector3(new THREE.Vector3(way.x, 0.42 + near * 0.2, way.z));
    const now = new THREE.Spherical().setFromVector3(eye.clone().sub(t));
    const calm = 1 - Math.exp((-ms / 1000) * 1.1);
    now.theta += Math.atan2(Math.sin(wish.theta - now.theta), Math.cos(wish.theta - now.theta)) * calm;
    now.phi += (wish.phi - now.phi) * calm;
    now.radius += ((this.size.w < this.size.h ? 21 : 16) + near * 11 - now.radius) * calm;
    eye.copy(t).add(new THREE.Vector3().setFromSpherical(now));
    this.camera.lookAt(t);
  }

  /** The close look at the car. `turned` is where its nose pointed last, so the camera takes the corners with it. */
  private beside: { since: number; eye: THREE.Vector3; look: THREE.Vector3; at: THREE.Vector3; turned: number; there: boolean } | null = null;

  /** Goes up to the car and stays beside it until it flies anywhere else. People can turn round it and zoom in on it. */
  seeCar(inset: Inset) {
    this.closeRoom();
    this.getOff();
    this.flight?.cut?.();
    this.flight = null;
    this.following = null;
    this.setHover(null);
    this.insetTo = inset;
    this.controls.enabled = false;
    this.beside = { since: this.time, eye: this.camera.position.clone(), look: this.controls.target.clone(), at: new THREE.Vector3(), turned: 0, there: false };
    this.wake();
  }

  /** How fast the car drives, in km/h. The spy satellite measures it the same way: a unit of the city is three metres. */
  get carSpeed() {
    return this.o.reducedMotion ? 0 : this.car.speed * 3 * 3.6;
  }

  private leaveCar() {
    if (!this.beside) return;
    this.beside = null;
    this.controls.enabled = true;
    this.buildings.forEach((b) => this.fade(b, !b.place.nightOnly || isDark(this.hour)));
    this.applyInset();
    this.o.onLeaveCar();
  }

  /** Runs after the car has moved, so the picture of it never shakes. */
  private stepCar(ms: number) {
    const c = this.beside;
    if (!c || this.flight || this.showing) return;
    this.wake();
    const [t, eye] = [this.controls.target, this.camera.position];
    const at = this.car.group.localToWorld(new THREE.Vector3(0, 0.62, 0));
    const turned = this.car.group.rotation.y;
    const share = Math.min(1, ms / 260);
    for (const side of ['left', 'right', 'bottom'] as const) this.inset[side] += (this.insetTo[side] - this.inset[side]) * share;
    this.applyInset();
    if (c.there) {
      eye.sub(c.at).applyAxisAngle(UP, turned - c.turned).add(at);
      t.copy(at);
      this.controls.update();
    } else {
      // From wherever it is to the front corner of the car
      const k = this.o.reducedMotion ? 1 : ease(THREE.MathUtils.clamp((this.time - c.since) / 2600, 0, 1));
      const far = this.size.w < this.size.h ? 11 : 6.2;
      const spot = new THREE.Vector3().setFromSphericalCoords(far, 1.27, turned + CAR_SIDE).add(at);
      t.lerpVectors(c.look, at, k);
      eye.lerpVectors(c.eye, spot, k);
      this.camera.lookAt(t);
      if (k === 1) {
        c.there = true;
        Object.assign(this.controls, { enabled: true, enableRotate: true, enablePan: false, minDistance: 2.7, maxDistance: 26, minPolarAngle: 0.25, maxPolarAngle: 1.5, minAzimuthAngle: -Infinity, maxAzimuthAngle: Infinity });
        this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      }
    }
    c.at.copy(at);
    c.turned = turned;
    this.clearCar(at, eye);
  }

  /** What stands between the camera and the car fades away until they are past it. */
  private clearCar(at: THREE.Vector3, eye: THREE.Vector3) {
    if (!this.beside!.there) return;
    const way = eye.clone().sub(at);
    const long = way.length();
    this.raycaster.set(at, way.normalize());
    this.buildings.forEach((b) => {
      const on = this.raycaster.intersectObject(b.hit, false)[0];
      this.fade(b, (!b.place.nightOnly || isDark(this.hour)) && !(on && on.distance < long + 0.6));
    });
  }

  /** The plane the camera goes along with. */
  private following: { name: PlaneName; since: number; at: THREE.Vector3; away: number; moved: boolean } | null = null;

  private follow(name: PlaneName) {
    const { from } = this.fleet!.whereIs(name);
    this.following = { name, since: this.time, at: this.fleet!.group.localToWorld(from.clone()), away: name === 'liner' ? 27 : name === 'jet' ? 21 : 15, moved: false };
    this.controls.minDistance = 6;
    this.controls.maxDistance = 70;
    this.o.onAirport('call', this.fleet!.about(name));
  }

  /** Goes along with a plane from its stand into the air. People can still look around it. */
  private stepFollow(ms: number) {
    const f = this.following;
    if (!f || this.flight) return;
    this.wake();
    const { from, doing, up } = this.fleet!.whereIs(f.name);
    const at = this.fleet!.group.localToWorld(from.clone());
    if (doing === 'fly' || doing === 'land' || doing === 'tour') f.moved = true;
    // High enough to have waved it goodbye, or safely on its stand again
    if (doing === 'away' || (doing === 'fly' && up > 34)) {
      this.following = null;
      const v = this.view(this.open!);
      return this.fly(v.position, v.target, 4500);
    }
    const go = THREE.MathUtils.smoothstep(this.time - f.since, 0, 2200);
    const pull = this.o.reducedMotion ? 1 : 1 - Math.exp((-ms / 1000) * (0.6 + go * 5));
    const t = this.controls.target;
    const step = at.clone().sub(t).multiplyScalar(pull);
    // The plane's own movement is taken over at once, so it never drags behind
    if (go === 1) step.addScaledVector(at.clone().sub(f.at), 1 - pull);
    f.at.copy(at);
    t.add(step);
    this.camera.position.add(step);
    if (go < 1) {
      const out = this.camera.position.clone().sub(t);
      const far = out.length();
      this.camera.position.copy(t).addScaledVector(out.normalize(), far + (f.away - far) * (1 - Math.exp((-ms / 1000) * 2.2)));
    }
  }

  /** What the camera went closer to. */
  private closeTo: 'ship' | 'runway' | 'boards' | null = null;
  /** Up to the bow of the warship or to the end of the runway where planes land, so their numbers can be read. A second click goes back. */
  goCloser(to: 'ship' | 'runway' | 'boards') {
    if (this.closeTo === to) {
      const v = this.view(this.open!);
      return this.fly(v.position, v.target);
    }
    const tall = this.size.w < this.size.h;
    const far = tall ? 1.35 : 1;
    let [target, position]: THREE.Vector3[] = [];
    if (to === 'ship') {
      const { ship } = this.port!.fleet;
      const [x, y, z] = sentinelSigns[0]!.at;
      target = ship.localToWorld(new THREE.Vector3(x, y, z - (tall ? 0.3 : 1.6)));
      position = ship.localToWorld(new THREE.Vector3(x - 11.5 * far, y + 4.6 * far, z + 3));
    } else if (to === 'boards') {
      const b = this.open!;
      const boards = b.place.id === 'offices' ? FLOORS_VIEW : BOARDS_VIEW;
      const [wide, high] = tall ? boards.tall : boards.size;
      target = this.inYard(b, boards.target);
      position = new THREE.Vector3(...boards.from).applyAxisAngle(UP, b.group.rotation.y).normalize().multiplyScalar(this.distance(wide, high)).add(target);
    } else {
      const { group } = this.open!;
      const x = RUNWAY.to - 22.4;
      target = group.localToWorld(new THREE.Vector3(x - 2, 0.1, RUNWAY.z));
      position = group.localToWorld(new THREE.Vector3(x + 13 * far, 10 * far, RUNWAY.z));
    }
    this.fly(position, target);
    this.closeTo = to;
  }

  private fly(position: THREE.Vector3, target: THREE.Vector3, ms?: number, done?: () => void, soft = false) {
    const cut = this.flight?.cut;
    this.flight = null;
    cut?.();
    if (this.near) this.o.onNear((this.near = false));
    this.following = null;
    this.closeTo = null;
    this.getOff();
    this.leaveCar();
    this.controls.enabled = false;
    const from = this.camera.position.clone();
    // A longer way takes longer, so the speed stays calm
    ms ??= THREE.MathUtils.clamp(FLIGHT + (from.distanceTo(position) - 40) * 16, FLIGHT, 4000);
    if (this.o.reducedMotion) ms = 0;
    const travel = this.controls.target.distanceTo(target);
    if (!soft && ms > 600 && (travel > 9 || from.distanceTo(position) > 30)) this.o.sound.whoosh(ms / 1000);
    this.insetFrom = { ...this.inset };
    this.flight = {
      start: this.time, ms, from, to: position, targetFrom: this.controls.target.clone(), targetTo: target, soft, lens: this.camera.fov, lensTo: this.lens,
      // Between neighbours the camera rises first, so the move reads as a swoop and not a slide.
      lift: !soft && from.y < 45 && position.y < 45 ? Math.min(16, travel * 0.3) : 0,
      ...(done ? { done } : {}),
    };
  }

  private stepFlight(now: number) {
    const f = this.flight;
    if (!f) return;
    const raw = f.ms ? THREE.MathUtils.clamp((now - f.start) / f.ms, 0, 1) : 1;
    // Out of the clouds it is already moving, and only has to slow down
    const t = f.settle ? 1 - (1 - raw) ** 3 : ease(raw);
    if (f.film) f.film((now - f.start) / 1000);
    else if (f.walk) this.stepWalk(f.walk(raw), raw === 1 ? f.targetTo : null);
    else this.swoop(f, t);
    this.camera.fov = f.zoom ? f.zoom((now - f.start) / 1000) : THREE.MathUtils.lerp(f.lens, f.lensTo, t);
    this.inset = { left: THREE.MathUtils.lerp(this.insetFrom.left, this.insetTo.left, t), right: THREE.MathUtils.lerp(this.insetFrom.right, this.insetTo.right, t), bottom: THREE.MathUtils.lerp(this.insetFrom.bottom, this.insetTo.bottom, t) };
    this.applyInset();
    this.drawFront();
    if (raw === 1) {
      this.flight = null;
      this.controls.enabled = true;
      f.done?.();
    }
  }

  private swoop(f: NonNullable<City['flight']>, t: number) {
    this.controls.target.lerpVectors(f.targetFrom, f.targetTo, t);
    // Swing around the target instead of moving in a straight line.
    const a = new THREE.Spherical().setFromVector3(f.from.clone().sub(f.targetFrom));
    const b = new THREE.Spherical().setFromVector3(f.to.clone().sub(f.targetTo));
    let turn = b.theta - a.theta;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    const s = new THREE.Spherical(THREE.MathUtils.lerp(a.radius, b.radius, t), THREE.MathUtils.lerp(a.phi, b.phi, t), a.theta + turn * t);
    this.camera.position.setFromSpherical(s).add(this.controls.target);
    this.camera.position.y += Math.sin(Math.PI * t) * f.lift;
    this.camera.position.x += Math.sin(Math.PI * t) * (f.aside ?? 0);
    this.camera.lookAt(this.controls.target);
  }

  /** Walks from the room someone is in to another one, through the doorways and up or down the stairs. With no room to go to, it leads outside. */
  private walkTo(b: Building, from: string, to: string | null, done?: () => void) {
    const goal = to ?? b.place.rooms[0]!.id;
    const { ways } = b.room!;
    // Rooms join up in one line, so there is only one way to go.
    const route = (at: string, seen: string[]): [x: number, y: number, z: number, turn: number][] | null => {
      if (at === goal) return [];
      for (const way of ways) {
        const side = way.rooms.indexOf(at);
        const next = way.rooms[1 - side];
        if (side < 0 || !next || seen.includes(next)) continue;
        const rest = route(next, [...seen, at]);
        const here = way.path.map(([x, y, z, going, back]) => [x, y, z, side ? back : going] as [number, number, number, number]);
        if (rest) return [...(side ? here.reverse() : here), ...rest];
      }
      return null;
    };
    const path = route(from, []);
    if (!to) path?.push(...b.room!.entry!.out);
    const v = this.view(b);
    if (!path?.length || this.o.reducedMotion) return this.fly(v.position, v.target, 1900, done, true);
    this.walkAlong(b, path, v, to ? 9000 : 11000, done);
  }

  /** Walks past a line of points at an even pace, and ends with a given view. */
  private walkAlong(b: Building, path: [x: number, y: number, z: number, turn: number][], v: { position: THREE.Vector3; target: THREE.Vector3 }, longest: number, done?: () => void) {
    const facing = (at: THREE.Vector3, target: THREE.Vector3): Step => {
      const d = target.clone().sub(at).normalize();
      return { at, turn: Math.atan2(-d.x, -d.z), tilt: Math.asin(d.y) };
    };
    const steps = [
      facing(this.camera.position.clone(), this.controls.target),
      ...path.map(([x, y, z, turn]) => ({ at: this.inRoom(b, new THREE.Vector3(x, y, z)), turn: THREE.MathUtils.degToRad(turn) + b.group.rotation.y, tilt: 0 })),
      facing(v.position, v.target),
    ];
    // Always turn the short way round, and look up or down the stairs a little.
    for (let i = 1; i < steps.length; i++) {
      const s = steps[i]!;
      const before = steps[i - 1]!;
      s.turn = before.turn + Math.atan2(Math.sin(s.turn - before.turn), Math.cos(s.turn - before.turn));
      const after = steps[i + 1];
      if (after) s.tilt = Math.atan2(after.at.y - before.at.y, Math.hypot(after.at.x - before.at.x, after.at.z - before.at.z)) * 0.45;
    }
    const curve = new THREE.CatmullRomCurve3(steps.map((s) => s.at), false, 'centripetal');
    const last = steps.length - 1;
    const smooth = (get: (s: Step) => number, t: number) => {
      const i = Math.min(last - 1, Math.floor(t * last));
      const value = (n: number) => get(steps[THREE.MathUtils.clamp(n, 0, last)]!);
      const k = t * last - i;
      const [a, c] = [value(i), value(i + 1)];
      const [into, out] = [i ? (c - value(i - 1)) / 2 : 0, i + 1 < last ? (value(i + 2) - a) / 2 : 0];
      return (2 * k ** 3 - 3 * k ** 2 + 1) * a + (k ** 3 - 2 * k ** 2 + k) * into + (3 * k ** 2 - 2 * k ** 3) * c + (k ** 3 - k ** 2) * out;
    };
    this.fly(v.position, v.target, THREE.MathUtils.clamp((curve.getLength() / PACE) * 1000, 2600, longest), done, true);
    this.flight!.walk = (raw) => {
      // Set off and arrive gently, and keep an even pace in between.
      const u = raw - Math.sin(raw * Math.PI * 2) / (Math.PI * 2) * 0.75;
      const t = curve.getUtoTmapping(u, 0);
      return { at: curve.getPoint(t), turn: smooth((s) => s.turn, t), tilt: smooth((s) => s.tilt, t) };
    };
  }

  private stepWalk({ at, turn, tilt }: Step, end: THREE.Vector3 | null) {
    this.camera.position.copy(at);
    if (end) this.controls.target.copy(end);
    else this.controls.target.set(-Math.sin(turn) * Math.cos(tilt), Math.sin(tilt), -Math.cos(turn) * Math.cos(tilt)).multiplyScalar(2).add(at);
    this.camera.lookAt(this.controls.target);
  }

  /** Leaves the front of the house out of the picture while the camera stands back from a room, further than the wall allows. */
  private drawFront() {
    const b = this.open;
    if (!b?.moving.length || !b.room) return;
    const z = this.camera.position.clone().sub(b.room.group.position).applyAxisAngle(UP, -b.group.rotation.y).z;
    // On the way out the wall comes back once someone has stepped inside it, and then stays
    const show = z < (b.room.entry?.front ?? 0) || (!this.roomIn && (this.fronted || !this.flight?.walk));
    // On the way to another room, the one they leave stays open until they are behind its front
    const cut = show ? null : this.flight && this.cut ? this.cut : this.roomIn;
    if (show === this.fronted && cut === this.cut) return;
    this.fronted = show;
    this.cut = cut;
    b.moving.forEach((part) => !part.door && (part.object.visible = show || (!!part.room && part.room !== cut)));
  }
  /** The room whose front is left out. */
  private cut: string | null = null;
  private fronted = true;

  private applyInset() {
    const { w, h } = this.size;
    // Doorways pass close by
    this.camera.near = this.cafeAt ? 0.07 : this.roomIn ? 0.12 : this.beside ? 0.3 : 0.5;
    this.camera.setViewOffset(w, h, (this.inset.right - this.inset.left) / 2, this.inset.bottom / 2, w, h);
  }

  /* ---------- what the page calls ---------- */

  /** Down through the last of the clouds. The buildings rise in a wave that starts at Home. Skipped when someone follows a link to a building. */
  playIntro(inset: Inset, still = false) {
    this.closeRoom();
    this.inset = this.insetTo = inset;
    this.applyInset();
    const end = this.overview();
    if (this.o.reducedMotion || still) {
      this.camera.position.copy(end);
      this.controls.target.copy(this.middle);
      return this.o.onArrive();
    }
    const home = this.buildings.get('home')!.group.position;
    const fromHome = (b: Building) => b.group.position.distanceTo(home);
    const furthest = Math.max(...[...this.buildings.values()].map(fromHome));
    // It falls almost straight down over Home, then curves out until the whole island is in view
    const target = home.clone().lerp(this.middle, 0.25);
    this.camera.position.copy(end).sub(this.middle).multiplyScalar(0.62).applyAxisAngle(UP, 0.75).add(target);
    this.camera.position.y = end.y * 1.5;
    this.controls.target.copy(target);
    this.intro = 0;
    const began = this.time;
    let drawn = 0;
    // Planes and ships on their way are part of their places, and they must not count: it would start as deep as they are high
    const tall = new Map([...this.buildings.values()].map((b) => {
      const box = new THREE.Box3();
      b.group.children.forEach((part) => part !== this.fleet?.group && part !== this.port?.group && box.expandByObject(part));
      return [b, box.max.y] as const;
    }));
    this.tweens.add((now) => {
      const s = (now - began) / 1000;
      const done = s >= 4.9 || !!this.open;
      this.intro = done ? 1 : THREE.MathUtils.clamp((s - 0.6) / 4.2, 0, 0.999);
      this.buildings.forEach((b) => {
        const t = done ? 1 : THREE.MathUtils.clamp((s - 0.6 - (fromHome(b) / furthest) * 2.3) / 1.8, 0, 1);
        // Up out of the ground in one piece, slower towards the end
        b.group.position.y = baseOf(b.place) - (1 - t) ** 3 * (tall.get(b)! + 0.5);
      });
      this.applyGlow();
      // Shadows follow every frame where that is easy, and now and then where it isn't
      if (done || this.usual < 18 || drawn++ % 5 === 0) this.renderer.shadowMap.needsUpdate = true;
      return !done;
    });
    this.fly(end, this.middle, 6400, () => this.o.onArrive());
    this.flight!.settle = true;
  }

  showOverview(inset: Inset) {
    this.closeRoom();
    this.insetTo = inset;
    this.fly(this.overview(), this.middle);
  }

  /** The first click on a building: the camera goes up to it. The second click, `goInside`, leads in. */
  showPlace(id: string, inset: Inset) {
    const b = this.buildings.get(id);
    if (!b) return;
    if (this.open !== b) this.closeRoom();
    if (id === 'airport' && this.open !== b && !this.o.reducedMotion) this.fleet?.greet();
    if (id === 'cinema' && this.cinema) {
      this.leaveDoors();
      // The sign goes dark while the camera is on its way, and comes on as it arrives
      if (this.open !== b && !this.o.reducedMotion) this.cinema.wakeUp(1.9);
    }
    this.open = b;
    // By day it is hidden, but someone who knows the address still finds it
    if (b.place.nightOnly) b.group.visible = true;
    this.insetTo = inset;
    this.setHover(null);
    this.applyGlow();
    if (b.place.things.length) this.openRoom(b);
    if (id === 'shop') this.nameShop();
    if (id === 'basketball-court' && this.court) this.nameCourt();
    this.nameEntrance(b);
    this.focused = null;
    this.roomIn = null;
    const v = this.view(b);
    this.clearSight(b, v);
    this.eager = false;
    this.chosen = performance.now();
    this.fly(v.position, v.target, undefined, () => {
      if (this.eager && this.open === b && !this.roomIn) this.goInside(b);
      this.eager = false;
    });
  }

  /** When a building was chosen, and whether it was clicked again while the camera was still on its way. */
  private chosen = 0;
  private eager = false;
  private goInside({ place }: Building) {
    if (place.rooms.length) this.o.onRoom(place.rooms[0]!.id);
    // There is nothing to go into at the station and the offices: their boards are what people come for
    else if (place.id === 'station' || place.id === 'offices') this.goCloser('boards');
    else this.o.onEnter(place.id);
  }

  /** The way into the buildings that open a page of their own. */
  private nameEntrance(b: Building) {
    const door = ENTRANCES[b.place.id];
    if (!door) return;
    this.thingLabels.forEach((l) => l.el.remove());
    const el = this.label('button', this.o.things, 'Go in', () => this.goInside(b));
    el.classList.add('tag--thing', 'tag--door');
    this.thingLabels = [{ id: 'front-door', el, at: this.inYard(b, door) }];
  }

  private isOn(b: Building) {
    return !!this.raycaster.intersectObject(b.group, true)[0];
  }

  /** Works a thing that does something, such as a lamp. Says whether it did. `first` is for when it is opened: then a running machine is left on. */
  press(thing: string, first = false) {
    const act = this.open?.room?.things.get(thing)?.act;
    const press = act?.press;
    const move = first && act?.running?.() ? undefined : press?.();
    if (move) {
      const began = this.time;
      // With reduced motion, go straight to where the movement ends.
      if (this.o.reducedMotion) move(Infinity);
      else {
        this.tweens.add((now) => {
          this.wake();
          return this.moving === move && move((now - began) / 1000);
        });
        this.moving = move;
      }
    }
    return !!press;
  }

  /** What the button for a thing says, for things that do something. */
  offers(thing: string) {
    return this.open?.room?.things.get(thing)?.act?.say?.();
  }

  /** Moves in on one thing in the open room, or right up to one of its photos. Given null, it steps back out. */
  focusThing(thing: string | null, inset = this.insetTo, picture: string | null = null) {
    if (!this.open || (this.focused === thing && this.picture === picture)) return;
    this.focused = thing;
    this.picture = picture;
    this.insetTo = inset;
    this.thingLabels.forEach((l) => {
      l.el.classList.toggle('is-open', l.id === thing);
      l.el.setAttribute('aria-expanded', String(l.id === thing));
    });
    const v = this.view(this.open);
    this.fly(v.position, v.target, 1500, undefined, true);
    this.open?.room?.things.forEach((t, id) => (t.material.emissiveIntensity = id === thing ? 0.13 : 0.06));
  }

  /** Moves the camera to the eye end of something, such as a telescope. Says whether there is one to look through. */
  lookThrough(thing: string, done: () => void) {
    const b = this.open;
    const ends = b?.room?.things.get(thing)?.eyepiece;
    if (!b || !ends) return false;
    this.focused = thing;
    this.picture = null;
    const [eye, ahead] = ends.map((p) => this.inRoom(b, p)) as [THREE.Vector3, THREE.Vector3];
    this.fly(eye, ahead, 1900, done, true);
    return true;
  }

  /** Draws the city once, so nothing has to be prepared when it comes into view. */
  warm() {
    this.renderer.render(this.scene, this.camera);
  }

  /** How dark it is now, from 0 to 1. */
  get darkness() {
    return this.glow;
  }

  /** Stops drawing while something else covers the city. */
  rest(still: boolean) {
    this.still = still;
  }
  private still = false;

  setHover(id: string | null) {
    if (this.hovered === id) return;
    this.hovered = id;
    if (id) this.o.sound.tick();
    this.buildings.forEach((b, key) => (b.body.emissiveIntensity = key === id ? 0.28 : 0));
    this.labels.forEach((l, key) => l.el.classList.toggle('is-hot', key === id));
    this.o.canvas.style.cursor = id ? 'pointer' : '';
  }

  setTime(mode: TimeMode) {
    this.mode = mode;
    const from = this.hour;
    const to = hourFor(mode);
    if (this.o.reducedMotion || Math.abs(from - to) < 0.05) {
      this.hour = to;
      return this.applyLight();
    }
    const began = this.time;
    this.tweens.add((now) => {
      if (this.mode !== mode) return false;
      const t = Math.min(1, (now - began) / 2400);
      this.hour = THREE.MathUtils.lerp(from, to, ease(t));
      this.applyLight();
      return t < 1;
    });
  }

  /* ---------- rooms ---------- */

  /** Builds the inside of a place, still hidden. */
  private furnish(b: Building): Room {
    const parts = this.furnishing(b);
    while (!parts.next().done);
    return b.room!;
  }

  /** The soft picture that shiny things in every room reflect. */
  private mirror: THREE.Texture | null = null;

  /** Builds a room one part at a time. */
  private *furnishing(b: Building): Generator<void, void> {
    if (b.room) return;
    if (!this.mirror) {
      const studio = new THREE.PMREMGenerator(this.renderer);
      this.mirror = studio.fromScene(new RoomEnvironment(), 0.04).texture;
      studio.dispose();
      yield;
    }
    const { mirror } = this;
    const room = yield* buildRoom(b.place, { gold: GOLD, mirror, changeTime: () => this.o.onChangeTime(isDark(this.hour) ? 'day' : 'night'), isDark: () => isDark(this.hour), sound: this.o.sound, pictures: b.place.pictures, changed: () => this.wake() });
    // Someone who went in meanwhile already has one
    if (b.room) return;
    b.room = room;
    const { movers, lights } = b.room;
    lights.forEach((set) => set(this.light));
    movers.forEach((move) => move(0));
    b.room.group.position.copy(b.group.position).setY(baseOf(b.place));
    b.room.group.rotation.y = b.group.rotation.y;
    this.scene.add(b.room.group);
    b.room.group.visible = false;
  }

  private openRoom(b: Building) {
    b.room = this.furnish(b);
    b.room.group.visible = true;
    if (!b.moving.length) b.room.group.scale.y = 0.001;
    this.nameThings(b);
    if (!b.moving.length) this.lift(b, true);
  }

  /** Names what can be clicked now: the front door of a house, or the things in a room. */
  private nameThings(b: Building) {
    this.thingLabels.forEach((l) => l.el.remove());
    const { rooms, things, doors } = b.room!;
    if (rooms.size && !this.roomIn) {
      const first = b.place.rooms[0]!.id;
      const el = this.label('button', this.o.things, 'Go in', () => this.o.onRoom(first));
      el.classList.add('tag--thing', 'tag--door');
      this.thingLabels = [{ id: 'front-door', el, at: this.inRoom(b, new THREE.Vector3(...b.room!.entry!.door)) }];
    } else this.thingLabels = [];
    const here = b.place.things.filter((t) => things.has(t.id) && (!rooms.size || t.room === (this.roomIn ?? undefined)));
    this.thingLabels.push(...here.map((t) => {
      const el = this.label('button', this.o.things, t.label, () => this.o.onThing(t.id));
      el.setAttribute('aria-expanded', 'false');
      el.classList.add('tag--thing');
      return { id: t.id, el, at: this.inRoom(b, things.get(t.id)!.top) };
    }));
    for (const door of doors.filter((d) => d.from === this.roomIn)) {
      const el = this.label('button', this.o.things, door.name, () => this.o.onRoom(door.to));
      el.classList.add('tag--thing', 'tag--door');
      this.thingLabels.push({ id: `door-${door.to}`, el, at: this.inRoom(b, door.top) });
    }
  }

  private closeRoom() {
    const b = this.open;
    if (b?.place.id === 'cinema') this.leaveDoors();
    if (b?.place.id === 'newspaper') this.daily?.putBack();
    if (b?.place.id === 'shop') {
      this.inShop = false;
      this.held = this.reading = null;
      this.shop?.lift(null);
      this.shop?.suggest(null);
      this.shop?.door(0);
    }
    if (b?.place.id === 'coffee-shop') {
      this.cafeAt = null;
      this.cafe?.door(0);
      this.cafe?.chair(CHAIR.in);
      this.clearTable();
    }
    this.spot = null;
    this.trip++;
    if (b?.moving.length) {
      this.turnDoor(b, false, 0);
      b.moving.forEach((part) => (part.object.visible = true));
      this.fronted = true;
      if (b.room) b.room.group.visible = false;
    }
    this.open = null;
    this.focused = this.picture = null;
    this.controls.enableRotate = true;
    this.roomIn = null;
    this.opening = false;
    this.applyGlow();
    this.hearRoom();
    this.thingLabels.forEach((l) => l.el.remove());
    this.thingLabels = [];
    this.buildings.forEach((x) => {
      const seen = x.place.nightOnly ? isDark(this.hour) : true;
      // The place itself comes back with its own movement
      if (x === b) x.group.visible = seen;
      else this.fade(x, seen);
    });
    if (b?.room && !b.moving.length) this.lift(b, false);
  }

  /** Opens a building with one room, or closes it again. The outside fades where it stands. */
  private lift(b: Building, up: boolean) {
    const from = b.opened ?? 0;
    // Arriving, the outside is seen for a moment first.
    const began = this.time + (up && !this.o.reducedMotion ? 1900 : 0);
    const ms = this.o.reducedMotion ? 0 : 1400;
    this.opening = up;
    this.tweens.add((now) => {
      if ((this.open === b) !== up) return false;
      const t = ms ? THREE.MathUtils.clamp((now - began) / ms, 0, 1) : 1;
      const k = THREE.MathUtils.lerp(from, up ? 1 : 0, ease(t));
      b.opened = k;
      b.body.opacity = b.glass.opacity = 1 - k;
      b.group.visible = k < 0.99;
      if (b.place.model) b.group.scale.setScalar(Math.max(0.001, 1 - k));
      if (b.room) b.room.group.scale.y = Math.max(0.001, k);
      if (t === 1) {
        if (up) this.opening = false;
        else if (b.room) b.room.group.visible = false;
        this.renderer.shadowMap.needsUpdate = true;
      }
      return t < 1;
    });
  }

  /** Hides anything standing between the camera and the building being visited. */
  private clearSight(b: Building, v: { target: THREE.Vector3; position: THREE.Vector3 }) {
    const line = new THREE.Line3(v.target, v.position);
    const p = new THREE.Vector3();
    const near = new THREE.Vector3();
    // The railway station is long, and its roof reaches into the way to the cinema
    const room = plotOf(b.place.id) > 13 ? 17 : b.place.id === 'cinema' ? 13 : 7.5;
    this.buildings.forEach((x) => {
      if (x === b) return;
      let clear = !x.place.nightOnly || isDark(this.hour);
      for (let y = 0; y <= x.height; y += 2) {
        p.set(x.place.position[0], baseOf(x.place) + y, x.place.position[1]);
        const along = line.closestPointToPointParameter(p, true);
        line.at(along, near);
        if (along > 0.02 && near.distanceTo(p) < room) clear = false;
      }
      this.fade(x, clear);
    });
  }

  /** Buildings between the camera and a place fade away, and come back the same way. */
  private fade(b: Building, seen: boolean) {
    if (this.o.reducedMotion || (b.group.visible === seen && !this.fading.has(b))) {
      b.group.visible = seen;
      return;
    }
    if (this.fading.get(b) === seen) return;
    this.fading.set(b, seen);
    b.group.visible = true;
    const began = this.time;
    const from = b.body.opacity === 1 && seen ? 0 : b.body.opacity;
    this.tweens.add((now) => {
      if (this.fading.get(b) !== seen) return false;
      const t = Math.min(1, (now - began) / 700);
      b.body.opacity = b.glass.opacity = THREE.MathUtils.lerp(from, seen ? 1 : 0, t);
      if (t < 1) return true;
      this.fading.delete(b);
      b.body.opacity = b.glass.opacity = 1;
      b.group.visible = seen;
      this.renderer.shadowMap.needsUpdate = true;
      return false;
    });
  }
  private fading = new Map<Building, boolean>();


  /* ---------- light ---------- */

  private applyLight() {
    const l = (this.light = lightAt(this.hour));
    (this.scene.background as THREE.Color).copy(l.sky);
    this.scene.fog!.color.copy(l.sky);
    this.sun.color.copy(l.sun);
    this.sun.intensity = l.sunPower;
    this.sun.position.copy(l.sunAt).add(CENTRE);
    this.fill.color.copy(l.fill);
    this.fill.groundColor.set(0x6f7078);
    this.fill.intensity = l.fillPower;
    this.glow = l.glow;
    this.applyGlow();
    this.renderer.shadowMap.needsUpdate = true;
    const dark = isDark(this.hour);
    this.buildings.forEach((b) => {
      if (b.place.nightOnly && this.open !== b) b.group.visible = dark;
    });
    this.buildings.forEach((b) => b.room?.lights.forEach((set) => set(l)));
    this.o.sound.night(dark);
    this.o.onTime({ text: cityTime().text, dark, live: this.mode === 'live' });
  }
  private light!: Light;

  /** The clock tower always tells the real time in Sri Lanka, whatever the light is doing. */
  private setHands() {
    const { hour } = cityTime();
    this.hands.forEach((h) => {
      h.hour.rotation.z = -((hour % 12) / 12) * Math.PI * 2;
      h.minute.rotation.z = -(hour % 1) * Math.PI * 2;
    });
  }

  /** How bright the city's own lights are. The midnight show turns them down. */
  private lamps = 1;

  /* ---------- the midnight show ---------- */

  private showing: { delivery?: Delivery & { glass: THREE.MeshStandardMaterial }; launch?: Launch & { paused: number | null; asked: boolean; away: boolean; onHold(): void; onSpace(): Promise<unknown> }; sky?: SkyWriting & { night: number }; newYear?: { lanterns: ReturnType<typeof buildLanterns>; sunrise: ReturnType<typeof buildSunrise>; off: Map<Building, number> }; began: number; cues: Cues; works: Pick<Fireworks, 'points' | 'set' | 'flash'>; tale?: Tale & { held: boolean; letter: THREE.Group; from: THREE.Vector3 }; from: { position: THREE.Vector3; target: THREE.Vector3; lens: number; inset: Inset }; next: number; bangs: { at: number; play: () => void }[]; onTime(t: number, plan: Cues): void; onEnd(): void } | null = null;

  /** Plays the show from its start. With reduced motion it is one still picture of the words. */
  startShow({ kind, before, words, whole, colours, onTime, onEnd }: { kind: 'christmas' | 'new-year'; before?: string[]; words: { wide: string[]; tall: string[] }; whole: boolean; colours: number[]; onTime(t: number, plan: Cues): void; onEnd(): void }) {
    if (!this.christmas) return onEnd();
    this.stopShow();
    this.closeRoom();
    this.setHover(null);
    this.flight = null;
    const plan = cues(whole, kind);
    const works = buildFireworks({ kind, ...(before ? { before } : {}), words, whole, colours, aspect: this.size.w / this.size.h });
    works.points.visible = false;
    this.scene.add(works.points);
    const { sound } = this.o;
    const bangs = [
      ...works.bangs.flatMap(({ rise, burst, large }) => [{ at: rise, play: () => sound.whistle() }, { at: burst + 0.25, play: () => sound.boom(large) }]),
      ...Array.from({ length: whole ? 12 : 4 }, (_, i) => ({ at: i * 1.75, play: () => sound.strike() })),
      ...(kind === 'new-year' ? Array.from({ length: -plan.start }, (_, i) => ({ at: -1 - i, play: () => sound.tock() })) : []),
    ].sort((a, b) => a.at - b.at);
    this.showing = { began: this.time, cues: plan, works, from: { position: this.camera.position.clone(), target: this.controls.target.clone(), lens: this.camera.fov, inset: { ...this.inset } }, next: 0, bangs, onTime, onEnd };
    this.controls.enabled = false;
    if (kind === 'new-year') {
      // Its own night: nothing of Christmas is in it
      const lanterns = buildLanterns([...this.buildings.values()].map((b) => b.place), plan.before! + 1.5, plan.greeting);
      lanterns.points.visible = false;
      const sunrise = buildSunrise();
      this.scene.add(lanterns.points, sunrise.sky);
      // The windows go dark one after another, the farthest from the clock tower first
      const tower = this.buildings.get('clock-tower')!.group.position;
      const far = [...this.buildings.values()].filter((b) => b.group.position !== tower).sort((a, b) => b.group.position.distanceTo(tower) - a.group.position.distanceTo(tower));
      this.showing.newYear = { lanterns, sunrise, off: new Map(far.map((b, i) => [b, plan.start * (1 - (0.15 + (0.8 * i) / far.length))])) };
      return;
    }
    const { santa } = this.christmas;
    santa.guest = (into, ahead) => {
      const t = this.showTime;
      const [a, b] = plan.santa;
      if (t < plan.sky[0]) return false;
      const u = (t - a) / (b - a);
      santa.group.visible = u > 0 && u < 1;
      const tall = Math.tan(THREE.MathUtils.degToRad(SKY_VIEW.lens / 2)) * 146;
      const half = tall * (this.size.w / this.size.h) + 9;
      const way = (k: number, v: THREE.Vector3) => v.set(SKY_VIEW.from.x + (k * 2 - 1) * half, 33.5 + tall * (0.12 + 0.2 * k * k + 0.05 * Math.sin(k * 9)), -30 + 14 * k);
      way(THREE.MathUtils.clamp(u, 0, 1), into);
      way(THREE.MathUtils.clamp(u, 0, 1) + 0.01, ahead);
      return 2.1;
    };
  }

  /** Planes write a message in smoke, or a friend's name for a birthday. It works all year, by day and at night. */
  startSky({ words, birthday, onTime, onEnd }: { words: string; birthday: boolean; onTime(t: number, plan: Cues): void; onEnd(): void }) {
    this.stopShow();
    this.closeRoom();
    this.setHover(null);
    this.flight = null;
    const aspect = this.size.w / this.size.h;
    const sky = buildSkywriting({
      lines: inLines(words, aspect < 0.8), birthday, aspect,
      streets: [...this.buildings.values()].filter((b) => !b.place.nightOnly).map((b) => b.place.position),
      finish: (m) => finished(m),
    });
    this.scene.add(sky.group);
    const { sound } = this.o;
    let quiet = () => {};
    const bangs = [
      ...sky.passes.map((at) => ({ at, play: () => sound.whoosh(3.4) })),
      ...(birthday ? [{ at: sky.cues.words - 1.2, play: () => (quiet = sound.birthday()) }] : [{ at: sky.cues.words, play: () => sound.chime() }]),
    ].sort((a, b) => a.at - b.at);
    const works = { points: sky.group as unknown as THREE.Points, set: () => {}, flash: (_: number, into: THREE.Color) => into };
    this.showing = { began: this.time, cues: sky.cues, works, sky: { ...sky, night: isDark(this.hour) ? 1 : 0 }, from: { position: this.camera.position.clone(), target: this.controls.target.clone(), lens: this.camera.fov, inset: { ...this.inset } }, next: 0, bangs, onTime, onEnd: () => (quiet(), onEnd()) };
    this.controls.enabled = false;
  }

  /**
   * The red button in the secret lair: the clock tower goes down, and a rocket comes up and leaves. It waits before the
   * countdown until `carryOn`, and once more above the air until `onSpace` is through. Then it stays under the new star until `stopShow`.
   */
  startLaunch({ name, onTime, onHold, onSpace, onEnd }: { name: string; onTime(t: number): void; onHold(): void; onSpace(): Promise<unknown>; onEnd(): void }) {
    this.stopShow();
    this.closeRoom();
    this.setHover(null);
    this.flight = null;
    const tower = this.buildings.get('clock-tower');
    if (!tower) return onEnd();
    const launch = buildLaunch((m) => underLamps(finished(m), 0, 0.3), name, this.scene, tower.group);
    launch.group.position.copy(tower.group.position);
    // The orbiter's back looks at the camera, a little from the side
    launch.group.rotation.y = tower.group.rotation.y + 1.5;
    this.scene.add(launch.group, launch.floor);
    const { sound } = this.o;
    const c = LAUNCH;
    const bangs = [
      { at: c.collar[0], play: () => sound.rumble(1.8, 0.3) },
      { at: c.sink[0], play: () => sound.rumble(6.6, 0.5) },
      { at: c.rise[0], play: () => sound.rumble(6.3, 0.35) },
      ...Array.from({ length: 10 }, (_, i) => ({ at: (i - 10) * BEAT, play: () => sound.tock() })),
      { at: c.burn, play: () => sound.rumble(4, 0.5) },
      { at: c.boost, play: () => sound.rumble(10, 1) },
      { at: c.apart, play: () => sound.rumble(1.2, 0.5) },
      { at: c.alone, play: () => sound.rumble(1, 0.3) },
      { at: c.tower[0], play: () => sound.rumble(4.4, 0.35) },
      { at: c.star, play: () => sound.chime() },
    ].sort((a, b) => a.at - b.at);
    // It counts as one of the city's shows, so the others wait for it
    const works = { points: launch.group as unknown as THREE.Points, set: () => {}, flash: (_: number, into: THREE.Color) => into };
    const from = this.overview();
    this.camera.position.copy(from);
    this.controls.target.copy(this.middle);
    const cues = { start: c.start, greeting: c.greeting, sky: [...c.sky], home: 1e6, end: 1e6 + 1 } as unknown as Cues;
    this.showing = { began: this.time, cues, works, launch: { ...launch, paused: null, asked: false, away: false, onHold, onSpace }, from: { position: from, target: this.middle, lens: LENS, inset: { ...this.inset } }, next: 0, bangs, onTime: (t) => onTime(t), onEnd };
    this.controls.enabled = false;
  }

  /** A letter goes to Sahan: a drone takes it from the letterbox to a jet, and the jet leaves with it. `short` shows only the letterbox. */
  startDelivery({ short, onTime, onEnd }: { short: boolean; onTime(t: number, cues: DeliveryCues): void; onEnd(): void }) {
    this.stopShow();
    this.closeRoom();
    this.setHover(null);
    this.flight = null;
    const [home, airport] = [this.buildings.get('home'), this.buildings.get('airport')];
    if (!home || !airport) return onEnd();
    const paint = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45 })), 0, 0.2);
    const glass = new THREE.MeshStandardMaterial({ color: 0x59646c, roughness: 0.2, emissive: 0xffc56b, emissiveIntensity: 0 });
    const delivery = buildDelivery({
      make: (draw) => {
        const shape = new Massing(finishes.airport);
        draw(shape);
        const part = shape.build(paint, glass);
        part.children.forEach((o) => (o.castShadow = false));
        return part;
      },
      home: home.group, airport: airport.group, short, tall: this.size.w < this.size.h,
    });
    this.scene.add(delivery.group);
    const { sound } = this.o;
    const c = delivery.cues;
    const bangs = [
      { at: 0.7, play: () => sound.rumble(1.4, 0.25) },
      { at: 1.6, play: () => sound.whoosh(1.8) },
      { at: c.scan + 1.2, play: () => sound.twinkle(3) },
      { at: c.scan + 1.7, play: () => sound.twinkle(6) },
      { at: c.scan + 2.2, play: () => sound.twinkle(9) },
      { at: c.lock, play: () => sound.tock() },
      { at: c.go, play: () => sound.whoosh(3.2) },
      ...(short ? [] : [
        { at: c.go + 3, play: () => sound.whoosh(3) },
        { at: c.go + 5.6, play: () => sound.whoosh(3) },
        { at: c.roll, play: () => sound.rumble(c.clouds - c.roll + 2, 0.8) },
        { at: c.shut, play: () => sound.tock() },
        { at: c.clouds, play: () => sound.whoosh(3) },
      ]),
      { at: c.words, play: () => sound.chime() },
    ].sort((a, b) => a.at - b.at);
    const works = { points: delivery.group as unknown as THREE.Points, set: () => {}, flash: (_: number, into: THREE.Color) => into };
    // It counts as one of the city's shows, so the others wait for it
    const cues = { start: 0, greeting: c.words, sky: [1e6, 1e6 + 1], home: 1e6, end: 1e6 + 1 } as unknown as Cues;
    this.showing = { began: this.time, cues, works, delivery: { ...delivery, glass }, from: { position: this.camera.position.clone(), target: this.controls.target.clone(), lens: this.camera.fov, inset: { ...this.inset } }, next: 0, bangs, onTime: (t) => onTime(t, c), onEnd: () => {
      paint.dispose();
      glass.dispose();
      sound.motor(0, 0, 0);
      onEnd();
    } };
    if (this.fleet && !short) this.fleet.lent = true;
    this.controls.enabled = false;
    void this.renderer.compileAsync(delivery.group, this.camera, this.scene).catch(() => null);
  }

  /** The film of the runway takes a moment to build, so it is made and drawn once while nobody can see the city. */
  prepareRunway(build: typeof buildRunway, plane: Plane, home = false) {
    const [airport, tall] = [this.buildings.get('airport'), this.size.w < this.size.h];
    const { waiting } = this;
    if (!airport || (waiting?.plane === plane && waiting.tall === tall && waiting.home === home)) return;
    this.forgetRunway();
    const film = build({ airport: airport.group, renderer: this.renderer, tall, home, plane });
    this.waiting = { film, plane, tall, home };
    // One dot of the picture is enough to send everything to the graphics card
    const { near, far } = this.scene.fog as THREE.Fog;
    const shot = film.view(film.cues.roll);
    const eye = new THREE.PerspectiveCamera(shot.lens, 1, this.camera.near, this.camera.far);
    eye.position.copy(shot.at);
    eye.lookAt(shot.look);
    film.set(film.cues.roll, this.glow, eye, new THREE.Color(), new THREE.Fog(0, near, far));
    this.scene.add(film.group);
    this.renderer.setScissorTest(true);
    this.renderer.setScissor(0, 0, 1, 1);
    this.renderer.render(this.scene, eye);
    this.renderer.setScissorTest(false);
    this.scene.remove(film.group);
  }
  forgetRunway() {
    this.waiting?.film.dispose();
    this.waiting = null;
  }
  private waiting: { film: ReturnType<typeof buildRunway>; plane: Plane; tall: boolean; home: boolean } | null = null;

  /** The runway opens for the SR-71, or closes over it. The film itself is fetched with the hangar. */
  startRunway({ build, home, plane, onTime, onEnd }: { build: typeof buildRunway; home: boolean; plane?: Plane; onTime(t: number, cues: DeliveryCues): void; onEnd(): void }) {
    this.stopShow(false);
    this.closeRoom();
    this.setHover(null);
    this.flight = null;
    const airport = this.buildings.get('airport');
    if (!airport) return onEnd();
    this.prepareRunway(build, plane ?? 'blackbird', home);
    const { film } = this.waiting!;
    this.waiting = null;
    this.scene.add(film.group);
    const { sound } = this.o;
    const [c, o] = [film.cues, film.opens];
    const bangs = (home
      ? [{ at: 0.2, play: () => sound.whoosh(4) }, { at: c.roll, play: () => sound.rumble(1.2, 0.35) }, { at: c.roll + 0.6, play: () => sound.whoosh(1.4) }, { at: c.words + 1.8, play: () => sound.rumble(6, 0.35) }, { at: c.shut - 3, play: () => sound.rumble(3.2, 0.3) }, { at: c.words, play: () => sound.chime() }]
      : [
        ...[0.9, 1.7, 2.5].map((at) => ({ at, play: () => sound.tock() })),
        { at: o.doors[0], play: () => sound.rumble(3.4, 0.45) },
        { at: film.from + 0.3, play: () => sound.rumble(6, 0.4) },
        { at: o.one, play: () => sound.boom(false) },
        { at: o.two, play: () => sound.boom(false) },
        { at: o.burn, play: () => sound.boom(true) },
        { at: o.burn, play: () => sound.rumble(10, 1) },
      ]).sort((a, b) => a.at - b.at);
    const works = { points: film.group as unknown as THREE.Points, set: () => {}, flash: (_: number, into: THREE.Color) => into };
    const cues = { start: 0, greeting: c.words, sky: [1e6, 1e6 + 1], home: 1e6, end: 1e6 + 1 } as unknown as Cues;
    const glass = new THREE.MeshStandardMaterial();
    this.showing = { began: this.time - film.from * 1000, cues, works, delivery: { ...film, glass }, from: { position: this.camera.position.clone(), target: this.controls.target.clone(), lens: this.camera.fov, inset: { ...this.inset } }, next: 0, bangs, onTime: (t) => onTime(t, c), onEnd: () => {
      sound.motor(0, 0, 0);
      onEnd();
    } };
    if (this.fleet) this.fleet.lent = true;
    this.controls.enabled = false;
    void this.renderer.compileAsync(film.group, this.camera, this.scene).catch(() => null);
  }

  private stepDelivery() {
    const s = this.showing!;
    const { cues: c, view, set, glass } = s.delivery!;
    glass.emissiveIntensity = this.glow * 0.9;
    const t = this.showTime;
    if (t >= c.end) return this.stopShow();
    const shot = view(t);
    // From wherever the visitor stands, over to the letterbox
    const to = s.delivery!.cut ? 1 : ease(THREE.MathUtils.clamp(t / 3.6, 0, 1));
    this.camera.position.copy(s.from.position).lerp(shot.at, to);
    this.controls.target.copy(s.from.target).lerp(shot.look, to);
    this.camera.fov = THREE.MathUtils.lerp(s.from.lens, shot.lens, to);
    this.camera.lookAt(this.controls.target);
    this.camera.rotateZ(shot.lean);
    const { left, right, bottom } = s.from.inset;
    this.inset = { left: left * (1 - to), right: right * (1 - to), bottom: bottom * (1 - to) };
    this.applyInset();
    const l = this.light;
    const fog = this.scene.fog as THREE.Fog;
    Object.assign(fog, { near: 170, far: 420 });
    const back = (this.scene.background as THREE.Color).copy(l.sky);
    fog.color.copy(back);
    const above = set(t, l.glow, this.camera, back, fog);
    // Nobody sees the city from above the clouds, so it does not have to be drawn
    const seen = above < 0.98;
    const { drone, effort, jet } = this.showing!.delivery!.heard(this.camera);
    this.o.sound.motor(drone, effort, jet, above);
    if (this.unseen === seen) this.hideCity(seen);
    while (s.next < s.bangs.length && s.bangs[s.next]!.at <= t) {
      const bang = s.bangs[s.next++]!;
      if (t - bang.at < 0.4) bang.play();
    }
    this.wake();
    s.onTime(t, s.cues);
  }

  /** What was put away while a picture above the clouds is shown. */
  private away: THREE.Object3D[] = [];
  private unseen = false;
  private hideCity(show: boolean) {
    this.unseen = !show;
    if (show) {
      this.away.forEach((o) => (o.visible = true));
      this.away = [];
      return;
    }
    const keep = this.showing?.delivery?.group;
    this.away = this.scene.children.filter((o) => o.visible && o !== keep && !(o instanceof THREE.Light) && o !== this.sun.target);
    this.away.forEach((o) => (o.visible = false));
  }

  /** The launch goes on from where it waits. */
  carryOn() {
    const s = this.showing;
    if (!s?.launch || s.launch.paused === null) return;
    s.began = this.time - (s.launch.paused - s.cues.start) * 1000;
    s.launch.paused = null;
  }

  private stepLaunch() {
    const s = this.showing!;
    const launch = s.launch!;
    const c = LAUNCH;
    const { smoothstep, lerp } = THREE.MathUtils;
    // With reduced motion there are two still pictures: the rocket where the tower was, and the star
    const calm = this.o.reducedMotion;
    if (launch.paused === null && !launch.asked && (calm || this.showTime >= c.hold)) {
      launch.asked = true;
      launch.paused = c.hold;
      launch.onHold();
    } else if (launch.paused === null && !launch.away && !calm && this.showTime >= c.space) {
      launch.away = true;
      launch.paused = c.space;
      void launch.onSpace().then(() => this.carryOn());
    }
    if (this.showing !== s) return;
    const t = launch.paused ?? (calm ? c.greeting + 6 : this.showTime);
    const soft = (from: number, to: number) => ease(THREE.MathUtils.clamp((t - from) / (to - from), 0, 1));
    const tower = this.buildings.get('clock-tower')!.group;
    const base = launch.group.position;
    const down = soft(...c.sink) * (1 - soft(...c.tower));
    tower.position.y = GROUND - TOWER_DEEP * down;
    // It shakes a little on its way
    const moving = down > 0.001 && down < 0.999;
    tower.position.x = base.x + (moving ? Math.sin(t * 43) * 0.012 * Math.sin(down * Math.PI) : 0);
    if (moving || (t > c.collar[0] && t < c.boost + 6) || (t > c.shut[0] && t < c.shut[1] + 0.2)) this.renderer.shadowMap.needsUpdate = true;
    tower.visible = down < 0.999;
    this.night.sink(down, TOWER_DEEP);

    const tall = this.size.w < this.size.h;
    const up = heightAt(Math.min(Math.max(0, t), c.space));
    const rough = calm ? 0 : 0.06 * smoothstep(t, c.burn, 0) * (1 - smoothstep(t, 1.5, 5));
    if (t <= c.space) {
      const away = (tall ? 47 : 35) * (1 + 0.03 * Math.sin(t * 0.2)) * (1 - 0.3 * smoothstep(t, 6.4, 9));
      // From the side, where neither the Christmas tree nor the crib stands in front of it
      // Higher while the ground is open, to look into it
      const into = soft(c.seam[0], c.sink[0] + 2) * (1 - soft(c.rise[0] + 1.6, c.rise[1] + 0.4));
      const lean = new THREE.Vector3(0.9, 0.34 + 0.42 * into, -0.5 + (t - c.start) * 0.005).applyAxisAngle(UP, tower.rotation.y).normalize();
      const close = base.clone().addScaledVector(lean, away);
      // It climbs along, but slower, so the stages fall away in front of the city
      const look = base.clone().setY((tall ? 5.5 : 7.6) - 2.6 * into + Math.max(0, up - 1.5) * 0.97);
      close.y += Math.min(60, Math.max(0, up - 2) * 0.5);
      const to = soft(...c.sky);
      this.camera.position.copy(s.from.position).lerp(close, to);
      this.controls.target.copy(s.from.target).lerp(look, to);
      // A longer lens for the moments when the stages let go
      this.camera.fov = lerp(LENS, LENS + (tall ? 14 : 9) - 17 * smoothstep(t, 2.6, 7), to);
      // On a wide screen the countdown stands to the left of it
      this.inset = { left: tall ? 0 : this.size.w * 0.2 * to * (1 - smoothstep(t, 0.5, 4)), right: 0, bottom: tall ? this.size.h * 0.2 * to * (1 - smoothstep(t, 0.5, 4)) : 0 };
    } else {
      this.camera.position.copy(SKY_VIEW.from);
      this.controls.target.copy(SKY_VIEW.to);
      this.camera.fov = SKY_VIEW.lens;
      this.inset = { left: 0, right: 0, bottom: 0 };
    }
    this.camera.position.x += Math.sin(t * 38) * rough;
    this.camera.position.y += Math.cos(t * 45) * rough;
    this.camera.lookAt(this.controls.target);
    this.applyInset();
    const fog = this.scene.fog as THREE.Fog;
    Object.assign(fog, { near: 230, far: 620 });

    // All the power goes to the rocket, so the lamps go down
    const dim = soft(c.start + 1.4, c.sink[0] + 2) * (1 - soft(c.tower[1] - 1, c.tower[1] + 2));
    this.lamps = 1 - 0.8 * dim;
    const l = this.light;
    // In the evening the night comes early, or the sea would still shine under a dark sky
    const dusk = 0.95 * smoothstep(l.glow, 0.15, 0.5) * soft(...c.sky);
    const n = (this.midnight ??= lightAt(23));
    this.sun.color.copy(l.sun).lerp(n.sun, dusk);
    this.sun.position.copy(l.sunAt).lerp(n.sunAt, dusk).add(CENTRE);
    if (t < c.sky[1]) this.renderer.shadowMap.needsUpdate = true;
    this.fill.color.copy(l.fill).lerp(n.fill, dusk);
    // A deeper sky, so the fire and the star have something to shine against
    const back = (this.scene.background as THREE.Color).copy(l.sky).lerp(LAUNCH_SKY, dusk);
    if (t > c.space) back.lerp(LAUNCH_SKY, 0.9);
    fog.color.copy(back);
    this.sun.intensity = lerp(l.sunPower, n.sunPower, dusk) * (1 - dim * 0.3);
    this.fill.intensity = lerp(l.fillPower, n.fillPower, dusk) * (1 - dim * 0.2);
    launch.set(t, l.glow, (this.size.h * this.renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))));
    if (t >= c.star) {
      this.stars ??= this.hangStars();
      this.stars.group.visible = true;
      this.stars.move(this.time / 1000, calm ? 1 : (t - c.star) / 2.2, 1);
    }
    this.flashing.setRGB(1, 0.55, 0.25).multiplyScalar(0.6 * smoothstep(t, c.boost, c.boost + 0.4) * (1 - smoothstep(up, 8, 80)) + 0.12 * smoothstep(t, c.burn, c.burn + 1) * (1 - smoothstep(up, 6, 70)));
    this.night.stage(this.lamps, 1000, this.flashing);
    this.applyGlow();
    while (!calm && s.next < s.bangs.length && s.bangs[s.next]!.at <= t) {
      const bang = s.bangs[s.next++]!;
      if (t - bang.at < 0.4) bang.play();
    }
    this.wake();
    s.onTime(t, s.cues);
  }

  private midnight: Light | null = null;
  private stars: Stars | null = null;
  private hangStars() {
    const stars = buildStars();
    this.scene.add(stars.group);
    return stars;
  }
  /** The stars of the missions that have flown. `second` says whether a visitor's dream has one as well. */
  showStars(second: boolean, lit: boolean) {
    this.stars ??= this.hangStars();
    this.stars.second(second);
    this.stars.group.visible = lit;
    this.wake();
  }

  private stepSky() {
    const s = this.showing!;
    const t = this.showTime;
    const { cues: c } = s;
    if (this.o.reducedMotion ? this.time - s.began > 14000 : t >= c.end) return this.stopShow(false), void this.arriveHome();
    const soft = (from: number, to: number) => ease(THREE.MathUtils.clamp((t - from) / (to - from), 0, 1));
    const [toSky, toHome] = [soft(...c.sky), soft(c.home, c.end)];
    const wide = SKY_VIEW.from.clone();
    wide.x += Math.sin((t - c.sky[1]) * 0.09) * 4 * toSky;
    const position = s.from.position.clone().lerp(wide, toSky);
    const target = s.from.target.clone().lerp(SKY_VIEW.to, toSky);
    position.lerp(this.overview(), toHome);
    target.lerp(this.middle, toHome);
    this.camera.position.copy(position);
    this.controls.target.copy(target);
    this.camera.lookAt(target);
    this.camera.fov = THREE.MathUtils.lerp(THREE.MathUtils.lerp(s.from.lens, SKY_VIEW.lens, toSky), LENS, toHome);
    const kept = (a: number, b: number) => THREE.MathUtils.lerp(a * (1 - toSky), b, toHome);
    this.inset = { left: kept(s.from.inset.left, this.insetTo.left), right: kept(s.from.inset.right, this.insetTo.right), bottom: kept(s.from.inset.bottom, this.insetTo.bottom) };
    this.applyInset();
    const fog = this.scene.fog as THREE.Fog;
    Object.assign(fog, { near: THREE.MathUtils.lerp(230, fog.near, toHome), far: THREE.MathUtils.lerp(560, fog.far, toHome) });
    // White smoke needs a deep blue behind it
    const back = (this.scene.background as THREE.Color).copy(this.light.sky);
    if (!s.sky!.night) back.lerp(SMOKE_SKY, 0.86 * toSky * (1 - toHome));
    fog.color.copy(back);
    s.sky!.set(t, s.sky!.night);
    while (s.next < s.bangs.length && s.bangs[s.next]!.at <= t) {
      const bang = s.bangs[s.next++]!;
      if (t - bang.at < 0.4) bang.play();
    }
    this.wake();
    s.onTime(t, c);
  }

  /** Sets the scene for a wish: a dark, quiet city with Santa waiting. The story starts with `sendLetter`. */
  startTale({ name, words, onTime, onEnd }: { name: string; words: string; onTime(t: number, plan: TaleCues): void; onEnd(): void }) {
    if (!this.christmas) return onEnd();
    this.stopShow();
    this.closeRoom();
    this.setHover(null);
    this.flight = null;
    const { santa, tree } = this.christmas;
    const tale = buildTale({ name, words, aspect: this.size.w / this.size.h, home: this.buildings.get('home')!.group.position, tree });
    const letter = new THREE.Group();
    letter.add(envelope());
    letter.visible = false;
    this.scene.add(tale.points, letter);
    const { sound } = this.o;
    const { cues: c } = tale;
    const bangs = [
      { at: 0, play: () => sound.whoosh(c.caught) },
      { at: c.caught, play: () => sound.bell(2) },
      { at: c.tree[0], play: () => sound.chime() },
      { at: c.spark[0], play: () => sound.whoosh(c.spark[1] - c.spark[0]) },
      ...Array.from({ length: Math.floor((c.write[1] - c.write[0]) / 0.17) }, (_, i) => ({ at: c.write[0] + i * 0.17, play: () => sound.twinkle(i) })),
      { at: c.words, play: () => sound.chime() },
      { at: c.heart, play: () => sound.boom(false) },
      { at: c.heart + 0.9, play: () => sound.boom(false) },
      ...tale.bangs.flatMap(({ rise, burst, large }) => [{ at: rise, play: () => sound.whistle() }, { at: burst + 0.2, play: () => sound.boom(large) }]),
    ].sort((a, b) => a.at - b.at);
    this.showing = { began: this.time, cues: cues(false), works: tale, tale: { ...tale, held: true, letter, from: new THREE.Vector3() }, from: { position: this.camera.position.clone(), target: this.controls.target.clone(), lens: this.camera.fov, inset: { ...this.inset } }, next: 0, bangs, onTime: (t) => onTime(t, c), onEnd };
    this.controls.enabled = false;
    santa.guest = (into, ahead) => {
      const on = !!this.showing && tale.santa(this.showTime, into, ahead);
      santa.group.visible = on;
      return on ? 1.1 : false;
    };
  }

  /** The letter is on its way up. */
  sendLetter() {
    const s = this.showing;
    if (!s?.tale?.held) return;
    s.tale.held = false;
    s.began = this.time;
  }

  private stepTale() {
    const s = this.showing!;
    const tale = s.tale!;
    const { cues: c } = tale;
    const t = this.showTime;
    if (this.o.reducedMotion ? !tale.held && this.time - s.began > 20000 : t >= c.end) return this.stopShow(false), void this.arriveHome();
    const soft = (from: number, to: number) => ease(THREE.MathUtils.clamp((t - from) / (to - from), 0, 1));

    // Over the city, behind Santa, at the tree, up to the name, and back over the city
    const position = s.from.position.clone();
    const target = s.from.target.clone();
    const [toSanta, toTree, toSky, toHome] = [soft(c.ride[0], c.ride[0] + 3), soft(c.drop[0] - 0.9, c.drop[1] + 0.9), soft(c.spark[0], c.write[0] + 0.3), soft(...c.home)];
    const go = (p: THREE.Vector3, q: THREE.Vector3, k: number) => {
      position.lerp(p, k);
      target.lerp(q, k);
    };
    if (toSanta && toTree < 1) {
      const [p, q] = [new THREE.Vector3(), new THREE.Vector3()];
      tale.follow(t, p, q);
      go(p, q, toSanta);
    }
    if (toTree) {
      const { start, end } = this.christmas!.tree;
      const turn = this.buildings.get('clock-tower')!.group.rotation.y;
      const look = start.clone().lerp(end, 0.62);
      const lean = new THREE.Vector3(-0.12 + (t - c.drop[0]) * 0.03, 0.3, 1).applyAxisAngle(UP, turn).normalize();
      go(look.clone().addScaledVector(lean, this.distance(13, 15.5)), look, toTree);
    }
    if (toSky) go(SKY_VIEW.from, SKY_VIEW.to, toSky);
    if (toHome) go(this.overview(), this.middle, toHome);
    this.camera.position.copy(position);
    this.camera.lookAt(target);
    this.camera.fov = THREE.MathUtils.lerp(THREE.MathUtils.lerp(THREE.MathUtils.lerp(s.from.lens, LENS, toSanta), SKY_VIEW.lens, toSky), LENS, toHome);
    const kept = (a: number, b: number) => THREE.MathUtils.lerp(a * (1 - toSanta), b, toHome);
    this.inset = { left: kept(s.from.inset.left, this.insetTo.left), right: kept(s.from.inset.right, this.insetTo.right), bottom: kept(s.from.inset.bottom, this.insetTo.bottom) };
    this.applyInset();

    // Dark at first. The lamps come on as he passes, spreading from Home.
    const down = (tale.held ? ease(Math.min(1, (this.time - s.began) / 1400)) : 1) * (1 - soft(...c.home));
    this.lamps = 1;
    const l = this.light;
    this.sun.intensity = l.sunPower * (1 - down * 0.6);
    this.fill.intensity = l.fillPower * (1 - down * 0.5);
    (this.scene.background as THREE.Color).copy(l.sky).multiplyScalar(1 - down * 0.5);
    (this.scene.fog as THREE.Fog).color.copy(this.scene.background as THREE.Color);
    const home = this.buildings.get('home')!.group.position;
    const { santa, tree } = this.christmas!;
    const passed = t <= 0 ? 170 * (1 - down) : THREE.MathUtils.smoothstep(t, 0.6, 2.4) * (Math.hypot(santa.position.x - home.x, santa.position.z - home.z) + 19);
    this.litFrom = home;
    this.lit = THREE.MathUtils.lerp(passed, 170, soft(c.ride[1] - 0.4, c.tree[1] + 1));
    const climbed = tree.start.y - 0.6 + (tree.end.y - tree.start.y + 1.8) * THREE.MathUtils.clamp((t - c.tree[0]) / (c.tree[1] - c.tree[0]), 0, 1) ** 0.85;
    s.works.set(t);
    s.works.flash(t, this.flashing);
    this.night.stage(1, t < c.tree[0] ? -1 : t > c.tree[1] ? 1000 : climbed, this.flashing, this.lit);
    this.applyGlow();

    // Held up in his hand, then let go, swaying down to the tree like a leaf
    const { letter } = tale;
    letter.visible = t > c.caught - 0.1 && t < c.drop[1];
    santa.carry(!tale.held && t < c.drop[0]);
    if (letter.visible) {
      const fall = THREE.MathUtils.clamp((t - c.drop[0]) / (c.drop[1] - c.drop[0]), 0, 1);
      const sway = Math.sin(fall * 9) * (1 - fall * 0.5);
      if (!fall) santa.hand(tale.from).add(new THREE.Vector3(0, 0.5, 0));
      letter.position.copy(tale.from).lerp(tree.start.clone().lerp(tree.end, 0.34).add(new THREE.Vector3(0, 0, 2.2)), fall ** 1.6);
      letter.position.x += sway * 0.9 * Math.min(1, fall * 4);
      letter.scale.setScalar(1 + 0.35 * fall);
      letter.lookAt(this.camera.position);
      letter.rotateZ(Math.sin(t * 1.9) * 0.05 * (1 - fall) - Math.cos(fall * 9) * 0.45 * Math.min(1, fall * 4));
    }
    while (s.next < s.bangs.length && s.bangs[s.next]!.at <= t) {
      const bang = s.bangs[s.next++]!;
      if (t - bang.at < 0.4) bang.play();
    }
    this.wake();
    s.onTime(t, s.cues);
  }
  /** During a wish, how far from Home the lights are on. */
  private lit = Infinity;
  private litFrom = new THREE.Vector3();

  /** Seconds after midnight, as the show counts them. */
  private get showTime() {
    const s = this.showing!;
    if (s.launch && s.launch.paused !== null) return s.launch.paused;
    if (s.tale) return s.tale.held ? -1 : this.o.reducedMotion ? s.tale.cues.still : (this.time - s.began) / 1000;
    return this.o.reducedMotion ? s.cues.greeting + 1 : s.cues.start + (this.time - s.began) / 1000;
  }

  stopShow(back = true) {
    const s = this.showing;
    if (!s) return;
    this.showing = null;
    this.scene.remove(s.works.points);
    if (s.launch) {
      s.launch.dispose();
      this.scene.remove(s.launch.floor);
      const tower = this.buildings.get('clock-tower')!;
      tower.group.position.set(tower.place.position[0], GROUND, tower.place.position[1]);
      tower.group.visible = true;
      this.night.sink(0, TOWER_DEEP);
      this.renderer.shadowMap.needsUpdate = true;
    } else if (s.delivery) {
      s.delivery.dispose();
      if (this.unseen) this.hideCity(true);
      if (this.fleet) this.fleet.lent = false;
    } else if (s.sky) s.sky.dispose();
    else {
      s.works.points.geometry.dispose();
      (s.works.points.material as THREE.Material).dispose();
    }
    if (s.newYear) {
      for (const thing of [s.newYear.lanterns.points, s.newYear.sunrise.sky]) {
        this.scene.remove(thing);
        thing.geometry.dispose();
        (thing.material as THREE.Material).dispose();
      }
      this.christmas!.group.visible = true;
      this.night.thaw(1);
      this.setHands();
    }
    if (s.tale) this.scene.remove(s.tale.letter);
    this.lit = Infinity;
    this.lamps = 1;
    this.night.stage(1, 1000, new THREE.Color(0, 0, 0));
    this.applyLight();
    if (this.christmas) {
      const { santa } = this.christmas;
      santa.guest = null;
      santa.carry(false);
      santa.group.visible = true;
      santa.again();
    }
    this.controls.enabled = true;
    if (back) this.fly(this.overview(), this.middle, this.o.reducedMotion ? 0 : 2400);
    s.onEnd();
  }

  private flashing = new THREE.Color();
  private stepShow() {
    if (this.showing!.launch) return this.stepLaunch();
    if (this.showing!.delivery) return this.stepDelivery();
    if (this.showing!.sky) return this.stepSky();
    if (this.showing!.tale) return this.stepTale();
    if (this.showing!.newYear) return this.stepNewYear();
    const s = this.showing!;
    const t = this.showTime;
    const { cues: c } = s;
    if (this.o.reducedMotion ? this.time - s.began > 12000 : t >= c.end) return this.stopShow(false), void this.arriveHome();
    const soft = (from: number, to: number) => ease(THREE.MathUtils.clamp((t - from) / (to - from), 0, 1));

    // The square first, from high enough to look over the roofs, then the whole sky, then the city as it was
    const tower = this.buildings.get('clock-tower')!.group;
    const near = this.distance(19, 17);
    const square = new THREE.Vector3(-0.8, 4.6, 3.2).applyAxisAngle(UP, tower.rotation.y).add(tower.position);
    const lean = new THREE.Vector3(-0.05 + t * 0.012, 0.56, 1).applyAxisAngle(UP, tower.rotation.y).normalize();
    const close = square.clone().addScaledVector(lean, near * (1.04 - 0.012 * (t - c.start)));
    const [toSquare, toSky, toHome] = [soft(c.start, Math.min(-0.2, c.start + 7)), soft(c.sky[0], c.sky[1]), soft(c.home, c.end)];
    const home = this.overview();
    const position = s.from.position.clone().lerp(close, toSquare);
    const target = s.from.target.clone().lerp(square, toSquare);
    const wide = SKY_VIEW.from.clone();
    wide.x += Math.sin((t - c.sky[1]) * 0.11) * 5 * toSky;
    position.lerp(wide, toSky).y += Math.sin(toSky * Math.PI) * 9;
    target.lerp(SKY_VIEW.to, toSky);
    position.lerp(home, toHome);
    target.lerp(this.middle, toHome);
    const fog = this.scene.fog as THREE.Fog;
    Object.assign(fog, { near: THREE.MathUtils.lerp(230, fog.near, toHome), far: THREE.MathUtils.lerp(560, fog.far, toHome) });
    this.camera.position.copy(position);
    this.controls.target.copy(target);
    this.camera.lookAt(target);
    this.camera.fov = THREE.MathUtils.lerp(THREE.MathUtils.lerp(THREE.MathUtils.lerp(s.from.lens, LENS, toSquare), SKY_VIEW.lens, toSky), LENS, toHome);
    const kept = (a: number, b: number) => THREE.MathUtils.lerp(a * (1 - toSquare), b, toHome);
    this.inset = { left: kept(s.from.inset.left, this.insetTo.left), right: kept(s.from.inset.right, this.insetTo.right), bottom: kept(s.from.inset.bottom, this.insetTo.bottom) };
    this.applyInset();

    // The city goes dark before midnight, and wakes up slowly at the end
    const down = soft(c.start + 0.5, Math.min(-0.3, c.start + 7)) * (1 - soft(c.greeting + 1, c.home + 3));
    const lit = 0.22 * soft(c.tree[0], c.tree[1]) + 0.12 * soft(c.sky[0], c.sky[1]);
    this.lamps = 1 - down * (1 - 0.1 - lit);
    const l = this.light;
    this.sun.intensity = l.sunPower * (1 - down * 0.62);
    this.fill.intensity = l.fillPower * (1 - down * 0.55);
    (this.scene.background as THREE.Color).copy(l.sky).multiplyScalar(1 - down * 0.55);
    fog.color.copy(this.scene.background as THREE.Color);
    const tree = t >= c.tree[1] ? 1000 : t < c.tree[0] ? 12 * (1 - THREE.MathUtils.smoothstep(down, 0.1, 0.8)) - 0.6 : 11.6 * ((t - c.tree[0]) / (c.tree[1] - c.tree[0])) ** 0.85 - 0.6;
    s.works.points.visible = true;
    s.works.set(t);
    s.works.flash(this.o.reducedMotion ? 0 : t, this.flashing);
    this.night.stage(this.lamps, tree, this.flashing);
    this.applyGlow();
    while (s.next < s.bangs.length && s.bangs[s.next]!.at <= t) {
      const bang = s.bangs[s.next++]!;
      if (t - bang.at < 0.4) bang.play();
    }
    this.wake();
    s.onTime(t, c);
  }

  /** New Year: the clock tower counts down in a dark city, the old year falls out of the sky, and the sun comes up on the new one. */
  private stepNewYear() {
    const s = this.showing!;
    const t = this.showTime;
    const { cues: c } = s;
    if (this.o.reducedMotion ? this.time - s.began > 12000 : t >= c.end) return this.stopShow(false), void this.arriveHome();
    const soft = (from: number, to: number) => ease(THREE.MathUtils.clamp((t - from) / (to - from), 0, 1));

    // Up to the clock, then backwards over the roofs until the whole sky is there, and home in the morning
    const tower = this.buildings.get('clock-tower')!.group;
    const face = new THREE.Vector3(0, 13.7, 0).applyAxisAngle(UP, tower.rotation.y).add(tower.position);
    const lean = new THREE.Vector3(0.42 - t * 0.014, 0.1, 1).applyAxisAngle(UP, tower.rotation.y).normalize();
    const close = face.clone().addScaledVector(lean, this.distance(13.5, 12.5) * (1 - 0.018 * (t - c.start)));
    const [toClock, toSky, toHome] = [soft(c.start, Math.min(-1, c.start + 6)), soft(c.sky[0], c.sky[1]), soft(c.home, c.end)];
    const position = s.from.position.clone().lerp(close, toClock);
    const target = s.from.target.clone().lerp(face, toClock);
    const wide = SKY_VIEW.from.clone();
    wide.x += Math.sin((t - c.sky[1]) * 0.09) * 6 * toSky;
    position.lerp(wide, toSky).y += Math.sin(toSky * Math.PI) * 7;
    target.lerp(SKY_VIEW.to, toSky);
    position.lerp(this.overview(), toHome);
    target.lerp(this.middle, toHome);
    this.camera.position.copy(position);
    this.controls.target.copy(target);
    this.camera.lookAt(target);
    this.camera.fov = THREE.MathUtils.lerp(THREE.MathUtils.lerp(THREE.MathUtils.lerp(s.from.lens, LENS, toClock), SKY_VIEW.lens, toSky), LENS, toHome);
    const kept = (a: number, b: number) => THREE.MathUtils.lerp(a * (1 - toClock), b, toHome);
    this.inset = { left: kept(s.from.inset.left, this.insetTo.left), right: kept(s.from.inset.right, this.insetTo.right), bottom: kept(s.from.inset.bottom, this.insetTo.bottom) };
    this.applyInset();

    // The hands run the last ten minutes, and stand together at twelve
    const left = Math.min(0, t) / -c.start;
    this.hands.forEach((h) => {
      h.minute.rotation.z = -left * (Math.PI / 3);
      h.hour.rotation.z = (-left * Math.PI) / 36;
    });

    // The first sunrise of the year. Until then it is night, whatever the visitor had.
    const dawn = soft(c.dawn![0], c.dawn![1]);
    const hour = dawn ? 28.6 + 1.55 * dawn : 28.6;
    if (Math.abs(this.hour - (hour % 24)) > 0.004 && toClock > 0.9) {
      this.hour = hour % 24;
      this.applyLight();
    }
    const down = soft(c.start + 0.5, -0.6) * (1 - dawn);
    // The lights go out in ten steps, and at midnight they run out again from the clock tower
    const on = t < 0 ? Math.max(0, 1 - Math.ceil(10 * Math.min(1, (t - c.start) / -c.start)) / 10) : 1;
    this.lamps += ((t < 0 ? 0.03 + 0.97 * on : 1) - this.lamps) * (this.o.reducedMotion ? 1 : 0.22);
    const l = this.light;
    this.sun.intensity = l.sunPower * (1 - down * 0.6);
    this.fill.intensity = l.fillPower * (1 - down * 0.5);
    const sky = this.scene.background as THREE.Color;
    sky.copy(l.sky).multiplyScalar(1 - down * 0.5);
    const fog = this.scene.fog as THREE.Fog;
    fog.color.copy(sky);
    Object.assign(fog, { near: THREE.MathUtils.lerp(230, fog.near, toHome), far: THREE.MathUtils.lerp(560, fog.far, toHome) });
    this.christmas!.group.visible = toHome > 0.6;
    this.night.thaw(t < 0 ? 1 - soft(c.start, c.start * 0.55) : soft(c.home + 1, c.end));
    const { lanterns, sunrise, off } = s.newYear!;
    s.works.points.visible = lanterns.points.visible = true;
    s.works.set(t);
    lanterns.set(t, 1 - soft(c.home, c.end - 1));
    sunrise.set(dawn, soft(c.dawn![0], c.dawn![0] + 5) * (1 - soft(c.home, c.home + 2.4)));
    s.works.flash(this.o.reducedMotion ? 0 : t, this.flashing);
    const reach = t < 0 ? Infinity : 6 + t * 17;
    this.night.stage(this.lamps, -10, this.flashing, reach, tower.position);
    this.applyGlow();
    off.forEach((at, b) => (b.glass.emissiveIntensity *= t < 0 ? (t < at ? 1 : 0.04) : Math.max(0.04, 1 - THREE.MathUtils.smoothstep(b.group.position.distanceTo(tower.position), reach - 8, reach))));
    while (s.next < s.bangs.length && s.bangs[s.next]!.at <= t) {
      const bang = s.bangs[s.next++]!;
      if (t - bang.at < 0.4) bang.play();
    }
    this.wake();
    s.onTime(t, c);
  }

  /** After the show the camera is already where it belongs. */
  private arriveHome() {
    this.lens = LENS;
    const home = this.overview();
    this.camera.position.copy(home);
    this.controls.target.copy(this.middle);
    this.inset = { ...this.insetTo };
    this.applyInset();
  }

  /** New lights climb the tree from the bottom. */
  dressTree() {
    if (!this.christmas) return;
    const { start, end } = this.christmas.tree;
    this.night.dress();
    this.o.sound.chime();
    const began = this.time;
    const run = Symbol();
    this.dressing = run;
    this.tweens.add((now) => {
      if (this.dressing !== run) return true;
      const t = this.o.reducedMotion ? 1 : Math.min(1, (now - began) / 1300);
      this.night.climb(start.y - 0.6 + (end.y - start.y + 1.4) * t);
      if (t === 1) this.night.climb(100);
      return t === 1;
    });
    this.wake();
  }
  private dressing: symbol | null = null;

  openGift() {
    this.christmas?.gift.open();
    this.wake();
  }

  private applyGlow() {
    this.buildings.forEach((b) => {
      const on = this.lit < 1000 ? 1 - THREE.MathUtils.smoothstep(b.group.position.distanceTo(this.litFrom), this.lit - 6, this.lit) : this.intro >= 1 ? 1 : THREE.MathUtils.smoothstep(this.intro, b.delay * 0.8, b.delay * 0.8 + 0.12);
      b.glass.emissiveIntensity = this.glow * (0.25 + 0.75 * this.lamps) * on * (b.place.open ? 1.5 : 0.75);
      // White walls take the colour of the lamps better when the moon leaves them a little darker
      if (!b.place.open && !painted(b.place.id)) b.body.color.set(0xe4e3df).multiplyScalar(1 - 0.2 * this.glow);
    });
    if (this.bell) {
      this.bell.dial.emissiveIntensity = 0.95 * this.glow;
      this.bell.brass.emissiveIntensity = 0.3 * this.glow;
    }
    this.night.set(this.glow, this.intro);
  }

  /* ---------- input ---------- */

  private aim(event: PointerEvent) {
    const r = this.o.canvas.getBoundingClientRect();
    this.raycaster.setFromCamera(new THREE.Vector2(((event.clientX - r.left) / r.width) * 2 - 1, -((event.clientY - r.top) / r.height) * 2 + 1), this.camera);
  }

  private pick(event: PointerEvent): { festive?: 'santa' | 'crib' | 'gift' | 'tree'; place?: string; thing?: string; picture?: string; room?: string; airport?: 'board' | 'tower'; plane?: PlaneName; runway?: true; harbour?: ReturnType<Port['near']>; cinema?: ReturnType<Front['near']>; signal?: true; clock?: true; bus?: true; car?: true; court?: true; shop?: ShopHit | null; cafe?: CafeHit | null; daily?: DailyHit; board?: string; enter?: true } {
    this.aim(event);
    if (this.showing || this.atClock || this.spot !== null) return {};
    const festive = this.pickFestive();
    if (festive) return { festive };
    if (!this.open && !this.ride && !this.beside && !this.o.reducedMotion && this.raycaster.ray.distanceToPoint(this.bus.group.localToWorld(new THREE.Vector3(...BUS_MIDDLE))) < 1.7) return { bus: true };
    if (!this.open && !this.beside && this.raycaster.ray.distanceToPoint(this.car.group.localToWorld(new THREE.Vector3(0, 0.6, 0))) < 1.5) return { car: true };
    if (this.open?.room?.rooms.size && !this.opening) {
      const { rooms, things, doors, prints } = this.open.room;
      const yard = this.roomIn ? undefined : this.raycaster.intersectObjects([...things.values()].filter((t) => !t.room).map((t) => t.hit), false)[0];
      if (yard) return { thing: yard.object.userData.thing as string };
      if (this.roomIn) {
        const inside = this.raycaster.intersectObjects([...things.values()].filter((t) => t.room === this.roomIn).map((t) => t.hit), false)[0];
        const print = this.raycaster.intersectObjects([...prints.values()].filter((p) => p.room === this.roomIn).map((p) => p.hit), false)[0];
        // A photo sits inside the box of the thing it belongs to
        if (print && (!inside || inside.distance > print.distance || inside.object.userData.thing === print.object.userData.thing)) return print.object.userData as { thing: string; picture: string };
        const door = this.raycaster.intersectObjects(doors.filter((d) => d.from === this.roomIn).map((d) => d.hit), false)[0];
        // The boxes around things are generous, so a doorway seen past one of them still counts as the doorway
        const inWay = () => this.raycaster.intersectObjects([...things.values()].filter((t) => t.room === this.roomIn).map((t) => t.object), true).some((h) => h.distance < door!.distance && isSolid(h.object));
        if (inside && (!door || inWay())) return { thing: inside.object.userData.thing as string };
        if (door) return { room: door.object.userData.room as string };
        // The rest of the house is walls from in here
        if (this.raycaster.intersectObjects([...rooms.values()].map((r) => r.hit), false)[0]) return {};
      } else if (this.raycaster.intersectObject(this.open.group, true)[0]) return { room: this.open.place.rooms[0]!.id };
    } else if (this.open?.room) {
      const hits = this.raycaster.intersectObjects([...this.open.room.things.values()].map((t) => t.hit), false);
      if (hits[0]) return { thing: hits[0].object.userData.thing as string };
    }
    if (this.open?.place.id === 'airport') {
      const { group } = this.open;
      const plane = this.fleet?.near(this.raycaster.ray);
      if (plane) return { plane };
      const on = this.raycaster.intersectObjects(group.children.filter((o) => o !== this.fleet?.group), true)[0];
      if (on) {
        const { x, y, z } = group.worldToLocal(on.point.clone());
        if (Math.hypot(x - RADAR[0], z - RADAR[2]) < 4.6 && y > 0.6) return { airport: 'tower' };
        if (y > 0.5) return { airport: 'board' };
        if (Math.abs(z - RUNWAY.z) < 5.7 && x > RUNWAY.from && x < RUNWAY.to) return { runway: true };
        return {};
      }
    }
    if (this.open?.place.id === 'cinema' && this.cinema) {
      const cinema = this.cinema.near(this.raycaster.ray.clone().applyMatrix4(this.cinema.group.matrixWorld.clone().invert()));
      if (cinema) return { cinema };
    }
    if (this.open?.place.id === 'shop' && this.shop) {
      const shop = this.shop.near(this.raycaster, this.inShop);
      if (shop || this.inShop) return { shop };
      if (this.raycaster.intersectObject(this.open.group, true)[0]) return { shop: 'door' };
    }
    if (this.open?.place.id === 'coffee-shop' && this.cafe) {
      const inside = this.cafeAt !== null;
      const at = this.cafeStop;
      const cafe = this.cafe.near(this.raycaster, at === 'out' || at === 'board' ? at : at === 'records' || at === 'tv' ? 'records' : 'other');
      if (cafe || inside) return { cafe };
      if (this.raycaster.intersectObject(this.open.group, true)[0]) return { cafe: 'door' };
    }
    if (this.open?.place.id === 'clock-tower' && this.years) {
      const dial = this.open.group.localToWorld(new THREE.Vector3(0, CLOCK.y, CLOCK.out));
      if (this.raycaster.ray.distanceToPoint(dial) < 1.6) return { clock: true };
    }
    if (this.open?.place.id === 'basketball-court' && this.court && this.raycaster.intersectObject(this.open.group, true)[0]) return { court: true };
    if (this.open?.place.id === 'newspaper' && this.daily) {
      const daily = this.daily.near(this.raycaster) ?? (this.raycaster.intersectObject(this.open.group, true)[0] ? 'door' : null);
      if (daily) return { daily };
    }
    if (this.open?.place.id === 'signal-tower' && this.signal) {
      if (this.raycaster.intersectObject(this.signal.dish, true)[0]) return { signal: true };
    }
    if (this.open?.place.id === 'harbour' && this.port) {
      const { ray } = this.raycaster;
      const harbour = this.port.near(ray.clone().applyMatrix4(this.port.group.matrixWorld.clone().invert()));
      if (harbour) return { harbour };
    }
    if (this.open?.place.id === 'station') {
      const board = this.platforms?.near(this.raycaster);
      if (board) return { board };
    }
    // Anywhere else on the building someone is at
    if (this.open?.place.open && !this.open.place.rooms.length && this.isOn(this.open)) return { enter: true };
    const targets = [...this.buildings.values()].filter((b) => b.group.visible && b !== this.open);
    // What is really under the pointer wins. The larger box around each building only catches near misses.
    const exact = this.raycaster.intersectObjects(targets.map((b) => b.group), true)[0];
    const owner = exact && targets.find((b) => {
      let o: THREE.Object3D | null = exact.object;
      while (o && o !== b.group) o = o.parent;
      return !!o;
    });
    if (owner) return { place: owner.place.id };
    const near = this.raycaster.intersectObjects(targets.map((b) => b.hit), false)[0];
    return near ? { place: near.object.userData.place as string } : {};
  }

  /** Santa can be clicked from anywhere outside. The crib and the present only from the square, where people can see them well. */
  private pickFestive() {
    if (!this.christmas || this.indoors) return;
    const { santa, crib, gift, tree } = this.christmas;
    const { ray } = this.raycaster;
    if (santa.group.visible && this.raycaster.intersectObject(santa.hit, false)[0]) return 'santa' as const;
    if (this.open?.place.id !== 'clock-tower') return;
    if (ray.distanceToPoint(gift.at) < 0.85) return 'gift' as const;
    if (ray.distanceToPoint(crib) < 2.7) return 'crib' as const;
    // The tree is a cone, so how near counts depends on how high
    const on = new THREE.Vector3();
    const near = Math.sqrt(ray.distanceSqToSegment(tree.start, tree.end, undefined, on));
    const high = (on.y - tree.start.y) / (tree.end.y - tree.start.y);
    if (near < 2.9 * (1 - high) + 0.35) return 'tree' as const;
  }

  private listen() {
    const c = this.o.canvas;
    let down: { x: number; y: number; at: number } | null = null;
    let touches = 0;
    c.addEventListener('pointerdown', (e) => {
      touches = e.isPrimary ? 1 : touches + 1;
      down = { x: e.clientX, y: e.clientY, at: performance.now() };
      if (this.drawing && e.isPrimary) {
        c.setPointerCapture(e.pointerId);
        this.onGlass(e);
      }
    });
    c.addEventListener('pointermove', (e) => this.drawing && down && e.isPrimary && (e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]).forEach((x) => this.onGlass(x)));
    for (const type of ['pointerup', 'pointercancel'] as const) c.addEventListener(type, () => this.cafe?.fog.draw(null));
    c.addEventListener('pointerup', (e) => {
      const [dx, dy] = down ? [e.clientX - down.x, e.clientY - down.y] : [0, 0];
      const swipe = this.picture && touches === 1 && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5;
      const tap = down && touches === 1 && Math.hypot(dx, dy) < 8 && performance.now() - down.at < 600;
      down = null;
      if (swipe) return this.o.onSwipe(dx < 0 ? 1 : -1);
      if (!tap || e.button !== 0 || this.drawing) return;
      // A second click that comes early counts once the camera is there. A double click is still one click
      if (this.flight) {
        if (this.open && !this.roomIn && !this.opening && performance.now() - this.chosen > 450) {
          this.aim(e);
          this.eager ||= this.isOn(this.open);
        }
        return;
      }
      const hit = this.pick(e);
      if (hit.festive === 'santa') {
        this.christmas!.santa.greet();
        this.wake();
        return this.o.onSanta();
      }
      if (hit.festive === 'tree') return this.dressTree();
      if (hit.festive) return hit.festive === 'crib' ? this.o.onCrib() : this.o.onGift();
      if (this.ride || this.beside) return hit.place ? this.o.onPlace(hit.place) : undefined;
      if (hit.bus) return this.o.onBus();
      if (hit.car) return this.o.onCar();
      if (hit.plane) return this.follow(hit.plane);
      if (this.following) {
        const v = this.view(this.open!);
        return this.fly(v.position, v.target);
      }
      if (hit.airport) return this.o.onAirport(hit.airport, hit.airport === 'tower' ? this.fleet?.clear() : undefined);
      if (hit.runway) return this.goCloser('runway');
      if (hit.cinema) return this.o.onCinema(hit.cinema);
      if (hit.shop !== undefined) return this.o.onShop(hit.shop);
      if (hit.cafe !== undefined) return this.o.onCafe(hit.cafe);
      if (hit.court) return this.o.onCourt();
      if (hit.daily) return this.o.onDaily(hit.daily);
      if (hit.board) return this.o.onBoard(hit.board);
      if (hit.signal) return this.o.onSignal();
      if (hit.clock) return this.o.onClock();
      if (hit.harbour === 'submarine') return this.o.onSubmarine();
      if (hit.harbour) {
        const docked = this.port!.patrol.doing === 'docked';
        if (this.port!.salute()) this.o.sound.horn();
        return hit.harbour === 'ship' && docked ? this.goCloser('ship') : undefined;
      }
      if (hit.thing) this.o.onThing(hit.thing, hit.picture);
      // A doorway leads on at once, also while a card is open
      else if (hit.room && this.roomIn) this.o.onRoom(hit.room);
      else if (this.focused) this.o.onThing(null);
      else if (hit.room) this.o.onRoom(hit.room);
      else if (hit.enter) this.goInside(this.open!);
      else if (hit.place) this.o.onPlace(hit.place);
    });
    this.controls.addEventListener('start', () => this.ride && (this.ride.turned = true));
    c.addEventListener('pointercancel', () => (down = null));
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || down || this.flight) return;
      this.pointed = e;
    });
    c.addEventListener('pointerleave', () => {
      this.pointed = null;
      this.setHover(null);
    });
    new ResizeObserver(() => this.resize()).observe(c.parentElement!);
    this.controls.addEventListener('change', () => {
      // Panning stops at the edge of the city.
      if (this.following || this.ride || this.beside) return;
      const t = this.controls.target;
      const x = THREE.MathUtils.clamp(t.x, -84, 100);
      const z = THREE.MathUtils.clamp(t.z, -50, 90);
      this.camera.position.x += x - t.x;
      this.camera.position.z += z - t.z;
      t.x = x;
      t.z = z;
      if (!this.flight && !this.showing) this.lookNear();
    });
  }

  /** Where the mouse is, until the city has looked what is there. Looking through all shapes takes a moment, so it happens a few times a second and not for every little move. */
  private pointed: PointerEvent | null = null;
  private lookedAt = 0;
  private detailed = 0;
  private look(now: number) {
    if (!this.pointed || this.atClock || this.flight || this.following || now - this.lookedAt < 110) return;
    this.lookedAt = now;
    const hit = this.pick(this.pointed);
    this.pointed = null;
    this.setHover(hit.place ?? null);
    if (this.open?.place.id === 'cinema' && !this.atBooth) this.cinema?.pick(typeof hit.cinema === 'object' && hit.cinema ? hit.cinema.film : null);
    if (hit.thing || hit.room || hit.festive || hit.airport || hit.plane || hit.runway || hit.harbour || hit.cinema || hit.signal || hit.clock || hit.court || hit.shop || hit.cafe || hit.daily || hit.board || hit.enter || hit.bus || hit.car) this.o.canvas.style.cursor = 'pointer';
  }

  private resize() {
    const box = this.o.canvas.parentElement!.getBoundingClientRect();
    if (!box.width || !box.height) return;
    this.size = { w: box.width, h: box.height };
    this.renderer.setSize(box.width, box.height, false);
    this.camera.aspect = box.width / box.height;
    this.applyInset();
    this.watching?.resize();
  }

  /** Called by the page after a resize, once it knows how much room the words need. */
  refit(inset: Inset) {
    this.insetTo = inset;
    this.thingLabels.forEach((l) => delete l.box);
    this.labels.forEach((l) => delete l.box);
    if (this.showing || this.following || this.ride || this.beside || this.watching) return;
    const v = this.goal();
    if (this.flight?.film) return void Object.assign(this.flight, { to: v.position, targetTo: v.target });
    // Mid-flight, only the destination changes.
    if (this.flight) {
      this.flight.to = v.position;
      this.flight.targetTo = v.target;
      this.flight.lensTo = this.lens;
      delete this.flight.walk;
      return;
    }
    this.fly(v.position, v.target, 0);
  }

  /* ---------- drawing ---------- */

  private frame = (now: number) => {
    requestAnimationFrame(this.frame);
    if (document.hidden || this.still) return;
    // Traffic alone does not need 60 frames a second, so the page rests when nobody is moving the camera.
    const busy = this.flight || this.showing || this.watching || this.tweens.size || now - this.touched < 1200;
    const gap = now - this.lastFrame;
    if (!busy && this.o.reducedMotion && gap < 250) return;
    // After a minute without a touch, or on a device that is too slow for every frame, it draws every second one. Even steps look smoother than uneven ones.
    if ((this.halved || (now - this.touched > 60000 && !this.watching)) && gap < 27) return;
    this.keepPace(gap, now);
    this.lastFrame = now;
    // After a short stall, movements carry on from where they were instead of jumping ahead
    this.time += Math.min(gap, Math.max(50, this.usual * 2));
    this.usual += (Math.min(gap, 1000) - this.usual) * 0.2;
    this.stepFlight(this.time);
    this.hearSteps();
    this.tweens.forEach((step) => step(this.time) || this.tweens.delete(step));
    if (!this.showing?.launch) this.stars?.move(this.o.reducedMotion ? 0 : this.time / 1000, 1, this.glow);
    if (this.showing) this.stepShow();
    else if (this.watching) this.controls.enabled = false;
    else if (!this.flight) {
      this.stepFollow(Math.min(gap, 100));
      this.stepRide(Math.min(gap, 100));
      // On the court, a drag aims the ball and doesn't turn the view
      if (this.spot !== null || this.drawing) this.controls.enabled = false;
      else if (!this.ride && !this.beside) this.controls.update();
      this.breathe(now);
      // Zooming can take the camera through the front wall
      this.drawFront();
    }
    this.movePlatforms?.();
    this.moveFirms?.(now / 1000);
    this.moveVisitors?.(now / 1000);
    if (!this.o.reducedMotion || now < 400 || this.watching?.moving) {
      this.movers.forEach((move) => move(now / 1000));
      this.open?.room?.movers.forEach((move) => move(now / 1000));
    } else if (this.open?.place.id === 'basketball-court' && this.court) this.moveCourt(now / 1000);
    else if (this.open?.place.id === 'shop') this.shop?.move(now / 1000, isDark(this.hour), this.glow, 0, true);
    else if (this.open?.place.id === 'coffee-shop' && this.cafe) this.moveCafe(now / 1000, this.cafeAt ? 0 : 20, true);
    else if (this.daily?.held) this.holdPage();
    this.stepCar(Math.min(gap, 100));
    if (!this.watching) this.look(now);
    if (now - this.detailed > 180 && this.intro >= 1) {
      this.detailed = now;
      detail(this.camera.position);
    }
    this.everyMinute();
    this.stepClock(Math.min(gap, 100), now);
    this.swingBell();
    this.listenAround(now);
    this.christmas?.follow(this.camera.position, this.controls.target, this.indoors, this.glow, this.showing?.tale ? 0.45 : this.showing ? 1 - 0.75 * THREE.MathUtils.smoothstep(this.showTime, this.showing.cues.sky[0], this.showing.cues.sky[1]) * (1 - THREE.MathUtils.smoothstep(this.showTime, this.showing.cues.home, this.showing.cues.end)) : 1);
    if (this.watching) {
      const step = Math.min(gap, 100) / 1000;
      this.watching.step(step, now / 1000);
      this.watching.draw(step);
    } else this.renderer.render(this.scene, this.camera);
    this.placeLabels();
    this.findScreen();
  };

  /** Finds a pace the device can hold: first every second frame, then a slightly softer picture. The picture only changes size while the camera rests, because that costs a moment. */
  private keepPace(ms: number, now: number) {
    if (ms > 400) return;
    this.recent.push(ms);
    if (this.recent.length < 50) return;
    const middle = this.recent.sort((a, b) => a - b)[25]!;
    this.recent = [];
    if (!this.halved) {
      if (middle > 19.5 && middle < 60) {
        this.halved = true;
        this.halvedAt = now;
      }
    } else if (middle < 29 || (middle < 36 && now - this.halvedAt > this.patience)) {
      // It may have been busy with something else, so it tries again now and then, less and less often
      this.halved = false;
      this.patience = Math.min(600000, this.patience * 3);
    }
    if (middle > 38) this.slow++;
    else this.slow = 0;
    if (this.flight || this.showing) return;
    const sharpness = this.renderer.getPixelRatio();
    if (this.slow >= 2 && sharpness > 0.75) {
      this.slow = 0;
      this.softened = now;
      // Too much again, soon after it was made sharper: the next try waits longer
      if (now - this.sharpened < 20000) this.trust = Math.min(120000, this.trust * 3);
      this.renderer.setPixelRatio(Math.max(0.75, sharpness * 0.8));
    } else if (middle < 36 && sharpness < sharpest() && now - this.softened > this.trust) {
      // It may only have been busy for a moment, so the picture gets sharper again, one step at a time
      this.softened = this.sharpened = now;
      this.renderer.setPixelRatio(Math.min(sharpest(), sharpness * 1.25));
    }
  }
  private recent: number[] = [];
  private halved = false;
  private halvedAt = 0;
  private patience = 20000;
  private slow = 0;
  private softened = 0;
  private sharpened = -Infinity;
  private trust = 4000;

  /** A footstep for every stride while someone walks through the house. */
  private hearSteps() {
    const walking = this.flight && this.open?.moving.length && (this.flight.walk || (this.opening && this.flight.soft));
    if (!walking) return void this.strideFrom.copy(this.camera.position);
    if (this.strideFrom.distanceTo(this.camera.position) < 1.15) return;
    this.strideFrom.copy(this.camera.position);
    this.o.sound.step();
  }
  private strideFrom = new THREE.Vector3();

  private everyMinute() {
    const { text } = cityTime();
    if (text === this.lastMinute || this.tweens.size || this.clockHour !== null) return;
    this.lastMinute = text;
    this.setHands();
    if (this.mode === 'live') {
      this.hour = hourFor('live');
      this.applyLight();
    } else this.o.onTime({ text, dark: isDark(this.hour), live: false });
  }

  private touched = 0;
  /** The clock that movements follow. */
  private time = 0;
  private usual = 16;
  wake() {
    this.touched = performance.now();
  }

  /** Is the camera within the walls of a place someone can walk into? */
  private get indoors() {
    if (this.inShop) return !this.flight?.film;
    if (this.cafe && this.open?.place.id === 'coffee-shop') return this.withinCafe;
    if (!this.open?.moving.length) return false;
    const { x, z } = this.open.group.position;
    return !!this.roomIn || Math.max(Math.abs(this.camera.position.x - x), Math.abs(this.camera.position.z - z)) < 5.2;
  }

  private placeLabels() {
    const near = this.camera.position.distanceTo(this.controls.target) < 105;
    const names: Tag[] = [];
    this.labels.forEach((l, id) => {
      const b = this.buildings.get(id)!;
      const show = !this.open && !this.beside && !this.showing && !this.watching && this.intro >= 1 && b.group.visible && (l.main || (near && !b.place.nightOnly) || this.hovered === id);
      if (show) names.push(l);
      else l.el.classList.remove('is-on');
    });
    this.arrange(names);
    if ((this.flight && (!this.flight.soft || this.flight.walk)) || this.opening) this.thingLabels.forEach((l) => l.el.classList.remove('is-on'));
    else this.arrange(this.thingLabels);
    if (this.focused && !this.picture) this.anchor(this.focused);
  }

  /** Tells the page where the opened thing is on screen. */
  private anchor(id: string) {
    const hit = this.open?.room?.things.get(id)?.hit;
    if (!hit) return;
    const { width, height, depth } = (hit.geometry as THREE.BoxGeometry).parameters;
    const v = new THREE.Vector3();
    const box = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity };
    for (let i = 0; i < 8; i++) {
      hit.localToWorld(v.set(i & 1 ? width / 2 : -width / 2, i & 2 ? height / 2 : -height / 2, i & 4 ? depth / 2 : -depth / 2)).project(this.camera);
      const [x, y] = [((v.x + 1) / 2) * this.size.w, ((1 - v.y) / 2) * this.size.h];
      Object.assign(box, { left: Math.min(box.left, x), right: Math.max(box.right, x), top: Math.min(box.top, y), bottom: Math.max(box.bottom, y) });
    }
    this.o.onAnchor(box);
  }

  /** Puts names above their buildings. Where two would overlap, the one behind moves up on a longer stem. */
  private arrange(tags: Tag[]) {
    const v = new THREE.Vector3();
    // In a room, names of things just past the edge wait at the side of the screen
    const edge = this.roomIn ? (this.size.w < this.size.h ? 3 : 1.35) : 1.05;
    const spots = tags.flatMap((tag) => {
      v.copy(tag.at).project(this.camera);
      const on = v.z < 1 && Math.abs(v.x) < edge && Math.abs(v.y) < 1.05;
      tag.el.classList.toggle('is-on', on);
      if (!on) return [];
      tag.box ??= { w: tag.el.offsetWidth + 8, h: tag.el.offsetHeight + 6 };
      const real = ((v.x + 1) / 2) * this.size.w;
      // Inside a place, names stay on the screen
      const x = this.open ? THREE.MathUtils.clamp(real, tag.box.w / 2, this.size.w - tag.box.w / 2) : real;
      const y = ((1 - v.y) / 2) * this.size.h;
      return [{ tag, x, y, real, top: y - STEM, ...tag.box }];
    });
    spots.sort((a, b) => b.y - a.y);
    spots.forEach((s, i) => {
      for (const other of spots.slice(0, i).sort((a, b) => b.top - a.top)) {
        if (Math.abs(s.x - other.x) < (s.w + other.w) / 2 && s.top > other.top - other.h && s.top - s.h < other.top) s.top = other.top - other.h;
      }
      const { x } = s;
      // Clear of the header too
      if (this.open) s.top = Math.max(s.top, HEADER + s.h);
      s.tag.el.style.transform = `translate(-50%, -100%) translate(${x}px, ${s.top}px)`;
      s.tag.el.style.setProperty('--stem', `${Math.abs(x - s.real) > 4 ? 0 : Math.max(0, s.y - s.top)}px`);
    });
  }

  /** What the visitor is close to, a few times a second. */
  private listenAround(now: number) {
    if (now - this.lastHeard < 250 || !this.o.sound.on) return;
    this.lastHeard = now;
    const at = this.controls.target;
    const far = this.camera.position.distanceTo(at);
    // From high above no single place stands out
    const low = this.indoors ? 0 : 1 - THREE.MathUtils.smoothstep(far, 34, 105);
    const to = (id: string, reach = 26) => {
      const p = this.buildings.get(id)?.group.position;
      return p ? low * (1 - THREE.MathUtils.smoothstep(Math.hypot(p.x - at.x, p.z - at.z), 6, reach)) : 0;
    };
    let jet = 0;
    if (this.fleet?.group.visible && !this.indoors && this.fleet.loudest.level > 0) {
      const from = this.fleet.group.localToWorld(this.fleet.loudest.at.clone());
      jet = this.fleet.loudest.level * (1 - THREE.MathUtils.smoothstep(from.distanceTo(this.camera.position), 22, 110)) ** 1.5;
    }
    const square = this.buildings.get('clock-tower')?.group.position;
    const away = square ? Math.hypot(square.x - at.x, square.z - at.z) : 60;
    const { smoothstep } = THREE.MathUtils;
    // Someone who went to a place hears it, also from the far side of a phone's picture
    const visiting = this.open?.place.id;
    const harbour = visiting === 'harbour' ? 1 : to('harbour', 34);
    const school = visiting === 'school' ? (this.indoors ? 0.55 : 1) : to('school');
    // At the airport, or behind a plane, the engines have the air to themselves during a take-off or a landing
    const work = this.fleet?.group.visible && !this.indoors ? this.fleet.loudest.level : 0;
    const field = this.following || visiting === 'airport' ? 1 : to('airport', 45);
    jet = Math.max(jet, 0.45 * work * field);
    const engines = smoothstep(work, 0.3, 0.7) * field;
    this.o.sound.hear({
      waves: Math.max(this.indoors ? 0 : 0.12, to('harbour'), 0.7 * to('airport')),
      market: to('night-market'),
      projector: to('cinema', 17),
      court: this.open?.place.id === 'basketball-court' ? 0 : to('basketball-court'),
      jet,
      // From the seat by its window the train can still be heard, far away
      train: this.train.visible && (!this.indoors || this.cafeAt) ? 1 - smoothstep(this.train.position.distanceTo(this.camera.position), 12, 75) : 0,
      harbour,
      school,
    }, (1.25 - 0.85 * smoothstep(away, 8, 62)) * (1 - 0.3 * smoothstep(far, 40, 170)), this.cafeAt && this.indoors ? 0 : Math.min(1 - 0.72 * Math.max(harbour, school), 1 - engines));
  }
  private lastHeard = 0;
  private train!: THREE.Object3D;
  private car!: DreamCar;
  private bus!: Bus;

  /** Sleigh bells, louder when he comes close. */
  private jingle(s: number) {
    const { santa } = this.christmas!;
    if (!santa.group.visible || this.indoors || this.showing?.delivery || this.showing?.launch || s - this.lastBell < 0.36) return;
    this.lastBell = s;
    const far = santa.position.distanceTo(this.camera.position);
    this.o.sound.bell(THREE.MathUtils.clamp(1 - (far - 20) / 170, 0, 1) ** 1.6);
  }
  private lastBell = 0;

  /** Over the control tower, where its words appear. */
  towerOnScreen() {
    const v = this.buildings.get('airport')!.group.localToWorld(new THREE.Vector3(...RADAR)).project(this.camera);
    return { x: ((v.x + 1) / 2) * this.size.w, y: ((1 - v.y) / 2) * this.size.h };
  }

  santaOnScreen() {
    const v = this.christmas!.santa.position.clone().project(this.camera);
    return { x: ((v.x + 1) / 2) * this.size.w, y: ((1 - v.y) / 2) * this.size.h };
  }

  /** For tests and for checking the budget while modelling. */
  stats() {
    const { calls, triangles } = this.renderer.info.render;
    return { calls, triangles, flying: !!this.flight };
  }

  /** Where a place is on screen, for tests. */
  locate(id: string) {
    const b = this.buildings.get(id)!;
    const v = b.hit.position.clone().project(this.camera);
    return { x: ((v.x + 1) / 2) * this.size.w, y: ((1 - v.y) / 2) * this.size.h, visible: b.group.visible };
  }
}
