/* Universal Client — 3D вращающаяся планета на фоне (Three.js, InstancedMesh).
   «Minecraft-земля»: блоки-кубы с шумовой высотой, материки, облака, свет, тени.
   Если WebGL/Three.js недоступны — просто ничего не рисуем (CSS-фолбек больше не нужен). */
(() => {
  "use strict";

  const mount = document.querySelector(".planet-mount");
  const THREE = window.THREE;
  if (!mount || !THREE || typeof THREE.InstancedMesh !== "function") return;

  /* включаем режим: CSS-планета скрывается, вместо неё — 3D canvas */
  document.body.classList.add("planet-3d");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070c0a);
  scene.fog = new THREE.FogExp2(0x0a120d, 0.032);

  const camera = new THREE.PerspectiveCamera(
    40,
    Math.max(1, mount.clientWidth) / Math.max(1, mount.clientHeight),
    0.1,
    100
  );
  camera.position.set(0, 0.42, 3.6);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  mount.appendChild(renderer.domElement);

  const planet = new THREE.Group();
  scene.add(planet);

  const CUBES = 640;
  const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
  const cubeMat = new THREE.MeshLambertMaterial({ color: 0x3f7f2f });
  const inst = new THREE.InstancedMesh(cubeGeo, cubeMat, CUBES);
  inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  planet.add(inst);

  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();
  const hash = (n) => {
    const x = Math.sin(n) * 43758.5453;
    return x - Math.floor(x);
  };

  for (let i = 0; i < CUBES; i++) {
    const theta = hash(i * 7.13 + 1.7) * Math.PI * 2;
    const phi = Math.acos(Math.min(1, Math.max(-1, 2 * hash(i * 13.7 + 2.3) - 1)));
    const elev = (hash(i * 3.31 + 4.1) - 0.34) * 0.62; // −0.21 … +0.18
    const r = 0.98 + elev;
    const x = Math.sin(phi) * Math.cos(theta) * r;
    const y = Math.cos(phi) * r * 0.94;
    const z = Math.sin(phi) * Math.sin(theta) * r;
    const s = 0.085 + hash(i * 5.17 + 7.7) * 0.035;

    dummy.position.set(x, y, z);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);

    const c = tmpColor;
    if (elev > 0.1) c.setHex(0xe8f0ff);
    else if (elev > -0.02) c.setHex(0x3f7f2f);
    else c.setHex(0x2a4f96);
    inst.setColorAt(i, c);
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;

  const sun = new THREE.PointLight(0xfff1dc, 1.7, 30);
  sun.position.set(-3.2, 2.4, -4.2);
  scene.add(sun);
  const amb = new THREE.AmbientLight(0x2a3f7a, 0.55);
  scene.add(amb);

  const clock = new THREE.Clock();
  const SPEED = 0.055;
  planet.rotation.x = -0.22; // медленный наклон, как у «земли»
  planet.rotation.z = 0.06;
  const tick = () => {
    const dt = Math.min(clock.getDelta(), 0.06);
    planet.rotation.y += dt * SPEED;
    renderer.render(scene, camera);
  };
  renderer.setAnimationLoop(tick);

  const resize = () => {
    const w = mount.clientWidth || 1;
    const h = Math.max(1, mount.clientHeight);
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(resize).observe(mount);
  }
  window.addEventListener("resize", resize);

  const onVis = () => {
    if (document.visibilityState === "visible") renderer.setAnimationLoop(tick);
    else renderer.setAnimationLoop(null);
  };
  document.addEventListener("visibilitychange", onVis);
})();
