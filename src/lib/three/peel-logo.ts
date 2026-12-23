import * as THREE from "three";
import { makeRenderer } from "./renderer";

const TURN = 158 * (Math.PI / 180);
const PHI = 24 * (Math.PI / 180);
/** Peel direction, and the fold line at right angles to it. */
const DIR = { x: Math.sin(PHI), y: -Math.cos(PHI) };
const FOLD = { x: Math.cos(PHI), y: Math.sin(PHI) };

/** Opaque bounds of a drawn image, in CSS px. */
function inkBounds(c: HTMLCanvasElement, scale: number) {
  const { data } = c.getContext("2d")!.getImageData(0, 0, c.width, c.height);
  let top = c.height, bottom = 0;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (data[4 * (y * c.width + x) + 3] > 8) {
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  return { top: top / scale, height: (bottom - top + 1) / scale };
}

/** The logo as a sticker whose lower corner curls up to show its coloured back. */
export function createPeelLogo(stage: HTMLElement, img: HTMLImageElement, backColour: string) {
  const w = img.offsetWidth, h = img.offsetHeight;
  if (!w || !h || !img.naturalWidth) return null;
  const sw = stage.clientWidth, sh = stage.clientHeight;
  const scale = Math.min(1.6 * (window.devicePixelRatio || 1), 2048 / Math.max(w, h));
  const paint = (tint?: string) => {
    const c = document.createElement("canvas");
    c.width = Math.round(w * scale);
    c.height = Math.round(h * scale);
    const g = c.getContext("2d")!;
    g.drawImage(img, 0, 0, c.width, c.height);
    if (tint) {
      g.globalCompositeOperation = "source-in";
      g.fillStyle = tint;
      g.fillRect(0, 0, c.width, c.height);
    }
    return c;
  };
  const face = paint();
  const ink = inkBounds(face, scale);

  const renderer = makeRenderer(stage);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(sw, sh, false);
  const scene = new THREE.Scene();
  // One world unit is one CSS px, so the sticker lands exactly on the image.
  const camera = new THREE.PerspectiveCamera(30, sw / sh, 1, 20000);
  camera.position.set(sw / 2, sh / 2, sh / 2 / Math.tan(Math.PI / 12));
  const light = new THREE.DirectionalLight(0xffffff, 2.6);
  light.position.set(sw / 2 - 820, sh / 2 + 760, 62);
  light.target.position.set(sw / 2, sh / 2, 0);
  scene.add(light, light.target, new THREE.AmbientLight(0xffffff, Math.PI * 0.95));

  const tex = (c: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };
  const faceTex = tex(face), backTex = tex(paint(backColour));
  const geo = new THREE.PlaneGeometry(w, h, 60, 60);
  const flat = new THREE.PlaneGeometry(w, h);
  const rest = Float32Array.from(geo.attributes.position.array);
  const mat = (map: THREE.Texture, side: THREE.Side) =>
    new THREE.MeshStandardMaterial({ map, side, transparent: true, alphaTest: 0.45, roughness: 0.86, metalness: 0 });
  const front = mat(faceTex, THREE.FrontSide), back = mat(backTex, THREE.BackSide);
  const residue = new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, opacity: 0, depthWrite: false, color: 0x6f8f16 });
  const group = new THREE.Group();
  const mark = new THREE.Mesh(flat, residue);
  mark.position.z = -0.3;
  mark.renderOrder = 1;
  const a = new THREE.Mesh(geo, front), b = new THREE.Mesh(geo, back);
  a.renderOrder = b.renderOrder = 2;
  group.add(mark, b, a);
  const s = stage.getBoundingClientRect(), r = img.getBoundingClientRect();
  group.position.set(r.left + r.width / 2 - s.left, sh - (r.top + r.height / 2 - s.top), 0);
  scene.add(group);

  const topAlong = (h / 2 - ink.top) * DIR.y;
  const endAlong = (h / 2 - ink.top - ink.height) * DIR.y;
  const radius = Math.max(2, 0.13 * ink.height);

  return {
    /** peel 0 to 1 */
    amount: 0,
    wobble: 0,
    frame(t: number) {
      const p = Math.min(1, Math.max(0, this.amount + this.wobble * 0.05 * Math.sin(t * 0.33 * 2 * Math.PI)));
      const angle = TURN + this.wobble * 10 * (Math.PI / 180) * Math.sin(t * 0.33 * 1.37 * Math.PI);
      const line = endAlong - p * 0.52 * (endAlong - topAlong);
      const pos = geo.attributes.position.array as Float32Array;
      for (let i = 0; i < pos.length; i += 3) {
        const x = rest[i], y = rest[i + 1];
        const d = x * DIR.x + y * DIR.y - line;
        let along = d, out = 0;
        if (d > 0) {
          const arc = Math.min(d / radius, angle), tail = Math.max(0, d - radius * angle);
          along = radius * Math.sin(arc) + tail * Math.cos(angle);
          out = radius * (1 - Math.cos(arc)) + tail * Math.sin(angle);
        }
        const across = x * FOLD.x + y * FOLD.y;
        pos[i] = FOLD.x * across + DIR.x * (line + along);
        pos[i + 1] = FOLD.y * across + DIR.y * (line + along);
        pos[i + 2] = out;
      }
      geo.attributes.position.needsUpdate = true;
      geo.computeVertexNormals();
      residue.opacity = 0.26 * Math.min(1, 1.6 * p);
      renderer.render(scene, camera);
    },
    dispose() {
      for (const d of [geo, flat, front, back, residue, faceTex, backTex, renderer]) d.dispose();
      renderer.domElement.remove();
    },
  };
}
export type PeelLogo = NonNullable<ReturnType<typeof createPeelLogo>>;
