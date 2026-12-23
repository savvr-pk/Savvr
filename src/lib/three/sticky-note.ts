import * as THREE from "three";
import { makeRenderer } from "./renderer";

const W = 1, H = 0.94, SPAN = 0.62;
const unit = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => unit(v) ** 2 * (3 - 2 * unit(v));

export interface NoteContent {
  title: string;
  items: string[];
}

function drawNote({ title, items }: NoteContent, w: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = Math.round((w * H) / W);
  const h = c.height, g = c.getContext("2d")!;
  const css = getComputedStyle(document.documentElement);
  const ink = "#7c4a12";
  const fill = g.createLinearGradient(0, 0, 0, h);
  fill.addColorStop(0, "#f9dd55");
  fill.addColorStop(1, "#f2cf3e");
  g.fillStyle = fill;
  g.fillRect(0, 0, w, h);
  g.fillStyle = g.strokeStyle = ink;
  g.font = `800 ${0.16 * w}px ${css.getPropertyValue("--font-heading")}`;
  g.fillText(title, 0.09 * w, 0.25 * h);
  g.font = `${0.058 * w}px ${css.getPropertyValue("--font-note")}`;
  g.lineCap = g.lineJoin = "round";
  g.lineWidth = Math.max(1, w / 256);
  items.forEach((item, i) => {
    const y = h * (0.42 + 0.17 * i);
    g.lineWidth = 0.012 * w;
    g.beginPath();
    g.moveTo(0.095 * w, y - 0.024 * w);
    g.lineTo(0.12 * w, y);
    g.lineTo(0.165 * w, y - 0.055 * w);
    g.stroke();
    g.fillText(item, 0.2 * w, y);
    g.lineWidth = Math.max(1, w / 256);
    g.setLineDash([3, 5]);
    g.beginPath();
    g.moveTo(0.09 * w, y + 0.04 * w);
    g.lineTo(0.91 * w, y + 0.04 * w);
    g.stroke();
    g.setLineDash([]);
  });
  return c;
}

/** A pinned paper note whose loose edges lift with idle wind, scrolling and the pointer. */
export function createStickyNote(host: HTMLElement, content: NoteContent) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
  camera.position.z = H / SPAN / (2 * Math.tan((17.5 * Math.PI) / 180));
  const renderer = makeRenderer(host);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(-2, 2.5, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.blurSamples = 20;
  sun.shadow.radius = 9;
  Object.assign(sun.shadow.camera, { left: -1.2, right: 1.2, top: 1.2, bottom: -1.2, near: 1, far: 10 });
  scene.add(sun, new THREE.AmbientLight(0xffffff, Math.PI * 0.72));

  const ratio = Math.min(window.devicePixelRatio || 1, 3);
  const texW = Math.max(256, Math.round(host.clientHeight * SPAN * ratio));
  const tex = new THREE.CanvasTexture(drawNote(content, texW));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const paper = new THREE.PlaneGeometry(W, H, 44, 44);
  const rest = Float32Array.from(paper.attributes.position.array);
  const paperMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, side: THREE.DoubleSide });
  const sheet = new THREE.Mesh(paper, paperMat);
  sheet.castShadow = true;
  const wallGeo = new THREE.PlaneGeometry(4, 4);
  const wallMat = new THREE.ShadowMaterial({ opacity: 0.2 });
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.z = -0.02;
  wall.receiveShadow = true;
  scene.add(sheet, wall);

  let dead = false;
  void document.fonts.ready.then(() => {
    if (dead) return;
    tex.image = drawNote(content, texW);
    tex.needsUpdate = true;
  });

  const resize = () => {
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  return {
    resize,
    frame(t: number, wind = 0, px = 0, py = 0, near = 0) {
      const pos = paper.attributes.position.array as Float32Array;
      const gust = Math.max(0, (Math.max(0, Math.sin(0.31 * t) * Math.sin(0.117 * t + 2)) - 0.25) / 0.75) ** 1.6 + wind * 1.1;
      for (let i = 0; i < pos.length; i += 3) {
        const x = rest[i], y = rest[i + 1];
        const down = (H / 2 - y) / H, side = Math.abs(x) / W;
        // Held under the tape at the top centre, free toward the bottom and corners.
        const loose = unit(smooth(down / 0.85) + smooth((side - 0.3) / 0.2) * (1 - smooth(down / 0.35)) * smooth(down / 0.12) * 0.55) ** 2.1;
        const corner = down * (0.5 - x / W);
        const flutter = 0.035 * (Math.sin(1.1 * t + 1.4 * down - 0.8 * x) + 0.5 * Math.sin(1.9 * t - 0.9 * down - 1.2 * x + 1.3));
        const tremble = 0.016 * (0.35 + 1.8 * gust) * (Math.sin(8.7 * t + 1.9 * x + 1.1 * down) + 0.6 * Math.sin(13.3 * t + 3.1 * x));
        const lift = 0.3 * gust * (0.55 + 0.45 * Math.sin(1.3 * t + 1.6 * x) + 0.9 * corner);
        const poke = 0.6 * near * (0.5 + 0.9 * (x * px + (down - 0.5) * py));
        const z = loose * (0.14 + flutter + tremble + lift + poke);
        pos[i + 2] = z;
        pos[i + 1] = y + z * z * 0.4 * smooth(down / 0.3);
      }
      paper.attributes.position.needsUpdate = true;
      paper.computeVertexNormals();
      renderer.render(scene, camera);
    },
    dispose() {
      dead = true;
      for (const d of [paper, paperMat, tex, wallGeo, wallMat, renderer]) d.dispose();
      renderer.domElement.remove();
    },
  };
}
