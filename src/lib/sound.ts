const S = "/savvr/sounds";
export const SOUNDS = {
  stretch: `${S}/stretch.mp3`,
  press: `${S}/press.mp3`,
  swish: `${S}/swish.mp3`,
  pop: `${S}/pop.mp3`,
  pull: `${S}/pull.mp3`,
  tick: `${S}/tick.mp3`,
  toggle: `${S}/toggle.mp3`,
  music: `${S}/music.m4a`,
} as const;

/* Sound is off until the visitor turns it on, and nothing is fetched before then. */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let on = false;
let music: AudioBufferSourceNode | null = null;
const buffers = new Map<string, Promise<AudioBuffer | null>>();

function wake(): { ctx: AudioContext; master: GainNode } {
  if (!ctx || !master) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.connect(ctx.destination);
  }
  void ctx.resume();
  return { ctx, master };
}

function load(url: string, audio: AudioContext) {
  let p = buffers.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(url))))
      .then((b) => audio.decodeAudioData(b))
      .catch(() => null);
    buffers.set(url, p);
  }
  return p;
}

async function start(url: string, volume: number, loop = false) {
  const a = wake();
  const buffer = await load(url, a.ctx);
  if (!buffer || !on) return null;
  const source = a.ctx.createBufferSource();
  const gain = a.ctx.createGain();
  source.buffer = buffer;
  source.loop = loop;
  gain.gain.value = volume;
  source.connect(gain).connect(a.master);
  source.start();
  return { source, gain, ctx: a.ctx };
}

export function playOnce(url: string, volume = 1) {
  if (on) void start(url, volume);
}

export function setSound(next: boolean) {
  on = next;
  if (!on) return void ctx?.suspend();
  wake();
  if (!music) void start(SOUNDS.music, 0.1, true).then((m) => (music = m?.source ?? null));
}

/** A looping sound whose volume and pitch follow a value, such as unroll speed. */
export function createLoop(url: string) {
  let voice: Awaited<ReturnType<typeof start>> = null;
  let pending = false;
  let dead = false;
  return {
    set(volume: number, rate = 1) {
      if (voice) {
        voice.gain.gain.setTargetAtTime(on ? volume : 0, voice.ctx.currentTime, 0.06);
        voice.source.playbackRate.setTargetAtTime(rate, voice.ctx.currentTime, 0.06);
      } else if (on && volume > 0 && !pending) {
        pending = true;
        void start(url, 0, true).then((v) => {
          pending = false;
          if (dead) v?.source.stop();
          else voice = v;
        });
      }
    },
    stop() {
      dead = true;
      voice?.source.stop();
      voice = null;
    },
  };
}
