import * as THREE from "three";

export function makeRenderer(host: HTMLElement) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.toneMapping = THREE.NoToneMapping;
  r.setClearColor(0, 0);
  host.append(r.domElement);
  return r;
}

export function disposeScene(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  scene.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    for (const m of [o.material].flat() as THREE.MeshStandardMaterial[]) {
      m.map?.dispose();
      m.dispose();
    }
  });
  renderer.dispose();
  renderer.domElement.remove();
}
