import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { disposeScene, makeRenderer } from "./renderer";

const DEG = Math.PI / 180;
const CAM_Z = 1.95;
const BAG_SIZE = 0.47;
/** The tape hangs behind the bag, so the bag always hides where it starts. */
const TAPE = { z: -0.31, width: 0.31, tooth: 0.045, teeth: 6 };
/** One print of the slogan is this many tape widths long. */
const PRINT = 6;

export interface HeroBag {
  /** yaw in degrees, px of tape pulled out, px cut from the top. */
  pose(yaw: number, pulled: number, cut?: number): void;
  drift(tiltX: number, yaw: number, tiltZ: number): void;
  resize(): void;
  draw(): void;
  dispose(): void;
}

/** The slogan printed down a length of tape, in the site's own colours. */
function printTape(slogan: string) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256 * PRINT;
  const css = getComputedStyle(document.documentElement);
  const g = c.getContext("2d")!;
  g.fillStyle = css.getPropertyValue("--brand") || "#b6fe00";
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = css.getPropertyValue("--brand-ink") || "#013900";
  g.translate(c.width / 2, c.height / 2);
  g.rotate(Math.PI / 2);
  let size = 190;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const font = () => (g.font = `800 ${size}px ${css.getPropertyValue("--font-heading")}`);
  font();
  size *= (c.height * 0.93) / g.measureText(slogan).width;
  size = Math.min(size, 215);
  font();
  g.fillText(slogan, 0, size * 0.04);
  return c;
}

/** Zigzag end, like tape cut on a dispenser. */
function teeth(tileLength: number) {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [];
  const put = (x: number, y: number) => {
    pos.push(x, y, 0);
    nor.push(Math.sin(1.2 * x), 0, Math.cos(1.2 * x));
    uv.push(x + 0.5, y / tileLength);
  };
  for (let i = 0; i < TAPE.teeth; i++) {
    const a = -0.5 + i / TAPE.teeth, b = -0.5 + (i + 1) / TAPE.teeth;
    put(a, 0); put((a + b) / 2, -TAPE.tooth); put(b, 0);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/** A paper bag that pulls a strip of printed tape down its host element. */
export async function createHeroBag(host: HTMLElement, url: string, slogan: string): Promise<HeroBag> {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
  camera.position.z = CAM_Z;
  const renderer = makeRenderer(host);
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const key = new THREE.DirectionalLight(0xffffff, 1.75);
  key.position.set(-1.8, 2.6, 2.6);
  const rim = new THREE.DirectionalLight(0xffffff, 0.5);
  rim.position.set(2.7, 1, 1.4);
  scene.add(key, rim, new THREE.AmbientLight(0xffffff, Math.PI * 0.72));

  const bag = new THREE.Group();
  scene.add(bag);

  const print = new THREE.CanvasTexture(printTape(slogan));
  print.colorSpace = THREE.SRGBColorSpace;
  print.wrapT = THREE.RepeatWrapping;
  print.anisotropy = aniso;
  const paper = new THREE.MeshStandardMaterial({ map: print, roughness: 0.62, side: THREE.DoubleSide });
  const tile = TAPE.width * PRINT;
  const plane = new THREE.PlaneGeometry(1, 1);
  plane.translate(0, -0.5, 0);
  // The strip is flat, but its normals fan out so light rolls across its width.
  const across = plane.attributes.position, fan = plane.attributes.normal;
  for (let i = 0; i < across.count; i++) {
    const a = 1.2 * across.getX(i);
    fan.setXYZ(i, Math.sin(a), 0, Math.cos(a));
  }
  const length = plane.attributes.uv as THREE.BufferAttribute;
  const strip = new THREE.Mesh(plane, paper);
  const lower = new THREE.Mesh(teeth(tile), paper);
  const upper = new THREE.Mesh(teeth(tile), paper);
  for (const m of [strip, lower, upper]) {
    m.position.z = TAPE.z;
    m.scale.x = TAPE.width;
    m.visible = false;
    scene.add(m);
  }

  let pxPerUnit = 1, dirty = true, last = "", yaw = 0;
  let sway = { x: 0, yaw: 0, z: 0 };
  const turn = () => {
    bag.rotation.set(sway.x * DEG, (yaw + sway.yaw) * DEG, sway.z * DEG);
    dirty = true;
  };

  const api: HeroBag = {
    pose(nextYaw, pulled, cut = 0) {
      const sig = `${nextYaw}|${pulled}|${cut}`;
      if (sig === last) return;
      last = sig;
      yaw = nextYaw;
      turn();
      const out = pulled / pxPerUnit;
      const bottom = Math.max(out - TAPE.tooth, 0);
      const top = Math.min(cut / pxPerUnit, bottom);
      const body = bottom - top;
      lower.visible = upper.visible = strip.visible = body > 0.001;
      upper.visible &&= top > 0.001;
      lower.position.y = -bottom;
      upper.position.y = strip.position.y = -top;
      upper.scale.y = -1;
      strip.scale.y = Math.max(body, 1e-4);
      // The print is fixed to the loose end, so the words travel down with the tape.
      for (let i = 0; i < length.count; i++) length.setY(i, across.getY(i) > -0.5 ? body / tile : 0);
      length.needsUpdate = true;
    },
    drift(x, swayYaw, z) {
      sway = { x, yaw: swayYaw, z };
      turn();
    },
    resize() {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2, 4096 / h));
      renderer.setSize(w, h, false);
      // The camera frames a square at the top; the view then extends down the host.
      camera.setViewOffset(w, w, 0, 0, w, h);
      pxPerUnit = w / (2 * (CAM_Z - TAPE.z) * Math.tan(17.5 * DEG));
      last = "";
      dirty = true;
    },
    draw() {
      if (!dirty) return;
      dirty = false;
      renderer.render(scene, camera);
    },
    dispose: () => disposeScene(scene, renderer),
  };

  try {
    const { scene: model } = await new GLTFLoader().loadAsync(url);
    model.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const m = o.material as THREE.MeshStandardMaterial;
      if (m.map) m.map.anisotropy = aniso;
    });
    model.scale.setScalar(BAG_SIZE);
    bag.add(model);
  } catch (e) {
    api.dispose();
    throw e;
  }
  return api;
}
