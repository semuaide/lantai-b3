import * as THREE from "three";

export type AnomalyKind =
  | "none"
  | "ward-figure"
  | "rolling-gurney"
  | "faceless-nurse"
  | "ceiling-crawler"
  | "trap-card"
  | "blackout-stalker";

export interface FloorScenario {
  floorLabel: string;
  wingName: string;
  isSafe: boolean;
  anomaly: AnomalyKind;
  hasBonusFuse: boolean;
}

function makeSteelTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, "#4c5458");
  grad.addColorStop(0.45, "#677176");
  grad.addColorStop(0.75, "#424a4e");
  grad.addColorStop(1, "#33393c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal brushed steel grain
  for (let i = 0; i < 1600; i++) {
    const y = Math.random() * 512;
    const x = Math.random() * 512;
    const w = 30 + Math.random() * 140;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(x, y, w, 1.2);
  }
  // Grime & rust streaks near bottom
  const grime = ctx.createLinearGradient(0, 320, 0, 512);
  grime.addColorStop(0, "rgba(32,22,14,0)");
  grime.addColorStop(1, "rgba(24,16,10,0.55)");
  ctx.fillStyle = grime;
  ctx.fillRect(0, 320, 512, 192);

  // Panel seam + rivets
  ctx.strokeStyle = "rgba(15,18,20,0.65)";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 504);
  for (let y = 32; y < 500; y += 90) {
    ctx.fillStyle = "rgba(20,24,26,0.7)";
    ctx.beginPath();
    ctx.arc(18, y, 4, 0, Math.PI * 2);
    ctx.arc(494, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHazardDoorTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext("2d")!;

  // Base industrial steel door
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, "#3b4447");
  grad.addColorStop(0.5, "#556065");
  grad.addColorStop(1, "#353d40");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 1024);

  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.05)";
    ctx.fillRect(Math.random() * 512, Math.random() * 1024, 50 + Math.random() * 120, 1.5);
  }

  // Worn yellow/black hazard stripe near bottom
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 845, 512, 72);
  ctx.clip();
  ctx.fillStyle = "#b88a1e";
  ctx.fillRect(0, 845, 512, 72);
  ctx.fillStyle = "#181a1b";
  for (let x = -120; x < 640; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 845);
    ctx.lineTo(x + 32, 845);
    ctx.lineTo(x + 6, 917);
    ctx.lineTo(x - 26, 917);
    ctx.closePath();
    ctx.fill();
  }
  // Grime over hazard tape
  ctx.fillStyle = "rgba(18,14,10,0.38)";
  ctx.fillRect(0, 845, 512, 72);
  ctx.restore();

  // Vertical recessed border
  ctx.strokeStyle = "rgba(10,12,14,0.7)";
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 488, 1000);

  // Scratches
  ctx.strokeStyle = "rgba(210,220,225,0.18)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const sx = 40 + Math.random() * 430;
    const sy = 250 + Math.random() * 550;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + (Math.random() - 0.5) * 90, sy + (Math.random() - 0.5) * 50);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeLinoleumTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const tile = 64;
  for (let y = 0; y < 512; y += tile) {
    for (let x = 0; x < 512; x += tile) {
      const alt = ((x / tile) + (y / tile)) % 2 === 0;
      ctx.fillStyle = alt ? "#4d5952" : "#343d38";
      ctx.fillRect(x, y, tile, tile);
      ctx.strokeStyle = "rgba(15,20,18,0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, tile, tile);
    }
  }
  // Scuffs & damp stains
  for (let i = 0; i < 240; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(10,14,12,0.18)" : "rgba(160,180,170,0.06)";
    ctx.beginPath();
    ctx.ellipse(Math.random() * 512, Math.random() * 512, 8 + Math.random() * 30, 3 + Math.random() * 14, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 12);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHospitalWallTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  // Upper stained cream plaster
  ctx.fillStyle = "#6c736b";
  ctx.fillRect(0, 0, 512, 265);
  // Lower vintage seafoam hospital dado
  ctx.fillStyle = "#35514a";
  ctx.fillRect(0, 265, 512, 247);
  // Rubber crash bumper strip
  ctx.fillStyle = "#1c2220";
  ctx.fillRect(0, 255, 512, 22);
  ctx.fillStyle = "#2b3330";
  ctx.fillRect(0, 260, 512, 6);
  // Water stains dripping down
  for (let i = 0; i < 45; i++) {
    const x = Math.random() * 512;
    const h = 40 + Math.random() * 200;
    const g = ctx.createLinearGradient(x, 0, x, h);
    g.addColorStop(0, "rgba(18,22,18,0.34)");
    g.addColorStop(1, "rgba(18,22,18,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 4 + Math.random() * 14, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(6, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlaqueTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#1b2022";
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = "#8a9294";
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 236);
  ctx.fillStyle = "#c8b272";
  ctx.font = "bold 30px monospace";
  ctx.textAlign = "center";
  ctx.fillText("LIFT BRANKAR RSJ", 256, 62);
  ctx.fillStyle = "#b5c2c4";
  ctx.font = "bold 20px monospace";
  ctx.fillText("MAKS 1600 KG · PASIEN & MEDIS", 256, 114);
  ctx.fillStyle = "#d95b5b";
  ctx.font = "bold 22px monospace";
  ctx.fillText("PERINGATAN LANTAI B3", 256, 166);
  ctx.fillStyle = "#8f9fa2";
  ctx.font = "18px monospace";
  ctx.fillText("TUTUP PINTU BILA ADA ANOMALI", 256, 208);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSignTexture(text: string, bg = "#0b3d28", fg = "#7affc2"): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#121615";
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = bg;
  ctx.fillRect(10, 10, 492, 108);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, 484, 100);
  ctx.fillStyle = fg;
  ctx.font = "bold 54px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


function makeGownTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#b8c6be");
  grad.addColorStop(0.55, "#8b9b93");
  grad.addColorStop(1, "#3b423e");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  // Vertical cloth folds
  for (let x = 0; x < 256; x += 18) {
    ctx.fillStyle = x % 36 === 0 ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.08)";
    ctx.fillRect(x, 0, 7, 512);
  }
  // Dried grime & rust/blood splatters near hem and chest
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = Math.random() > 0.45 ? "rgba(58,18,16,0.38)" : "rgba(18,22,20,0.35)";
    ctx.beginPath();
    ctx.ellipse(
      Math.random() * 256,
      140 + Math.random() * 360,
      6 + Math.random() * 26,
      10 + Math.random() * 44,
      (Math.random() - 0.5) * 0.4,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCardTexture(isTrap: boolean): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 164;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = isTrap ? "#2b090d" : "#072e23";
  ctx.fillRect(0, 0, 256, 164);

  // Glowing border
  ctx.strokeStyle = isTrap ? "#ff3b4b" : "#34ffbe";
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 244, 152);

  // Top header bar
  ctx.fillStyle = isTrap ? "#ff2a3c" : "#1de6a3";
  ctx.fillRect(14, 14, 228, 34);
  ctx.fillStyle = "#061410";
  ctx.font = "bold 20px monospace";
  ctx.textAlign = "center";
  ctx.fillText(isTrap ? "ERR // B3" : "AKSES B3", 128, 38);

  // Gold smart chip
  ctx.fillStyle = isTrap ? "#ff7766" : "#ffd66b";
  ctx.fillRect(24, 66, 38, 28);
  ctx.strokeStyle = "#181c1a";
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 66, 38, 28);

  // Hospital cross icon
  ctx.fillStyle = isTrap ? "#ff4a5a" : "#75ffd2";
  ctx.fillRect(198, 64, 12, 34);
  ctx.fillRect(187, 75, 34, 12);

  // ID text lines & magnetic barcode
  ctx.fillStyle = isTrap ? "#ff9ca4" : "#b8ffe8";
  ctx.fillRect(76, 68, 92, 8);
  ctx.fillRect(76, 84, 68, 7);

  for (let x = 24; x < 232; x += 9) {
    ctx.fillStyle = isTrap ? "rgba(255,70,85,0.85)" : "rgba(120,255,212,0.82)";
    ctx.fillRect(x, 114, (x % 18 === 0 ? 5 : 2), 30);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ElevatorScene {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;

  private doorLeft!: THREE.Group;
  private doorRight!: THREE.Group;
  private cabLight!: THREE.PointLight;
  private cabEmissiveMat!: THREE.MeshStandardMaterial;
  private emergencyLight!: THREE.PointLight;
  private corridorLight1!: THREE.PointLight;
  private corridorLight2!: THREE.PointLight;
  private corridorRedLight!: THREE.PointLight;

  private floorLedCanvas: HTMLCanvasElement;
  private floorLedTex: THREE.CanvasTexture;
  private wingSignMat!: THREE.MeshBasicMaterial;

  // Dynamic corridor content groups
  private safeCardGroup!: THREE.Group;
  private cardMesh!: THREE.Mesh;
  private cardRing!: THREE.Mesh;
  private cardLight!: THREE.PointLight;
  private bonusFuseMesh!: THREE.Mesh;

  private anomalyRoot!: THREE.Group;
  private wardFigure!: THREE.Group;
  private rollingGurney!: THREE.Group;
  private facelessNurse!: THREE.Group;
  private ceilingCrawler!: THREE.Group;
  private trapCardGroup!: THREE.Group;
  private blackoutStalker!: THREE.Group;

  // Animation state
  public doorOpenAmount = 0; // 0 = closed, 1 = open
  public targetDoorOpen = 0;
  public descending = false;
  public flickerLevel = 0.25;
  public activeAnomaly: AnomalyKind = "none";
  public anomalyProgress = 0; // 0..1 how close anomaly has moved
  public cameraLunge = 0;     // 0..1 forward dash when grabbing card
  public cameraShake = 0;     // impact recoil
  public jumpscareActive = false;
  private clock = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#060909");
    this.scene.fog = new THREE.FogExp2("#060a09", 0.088);

    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.08, 45);
    this.camera.position.set(0, 1.56, 1.24);
    this.camera.lookAt(0, 1.38, -4.5);

    this.floorLedCanvas = document.createElement("canvas");
    this.floorLedCanvas.width = 256;
    this.floorLedCanvas.height = 96;
    this.floorLedTex = new THREE.CanvasTexture(this.floorLedCanvas);
    this.floorLedTex.colorSpace = THREE.SRGBColorSpace;
    this.updateFloorLed("LT 6", false);

    this.buildLights();
    this.buildElevatorCab();
    this.buildDoors();
    this.buildCorridor();
    this.buildSafeCard();
    this.buildAnomalies();

    window.addEventListener("resize", this.onResize);
  }

  private onResize = (): void => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  private buildLights(): void {
    const hemi = new THREE.HemisphereLight("#8db3a8", "#18201e", 0.42);
    this.scene.add(hemi);

    // Overhead elevator fluorescent
    this.cabLight = new THREE.PointLight("#d7f0e6", 2.8, 7.5, 1.4);
    this.cabLight.position.set(0, 2.38, 0.25);
    this.scene.add(this.cabLight);

    // Warm amber emergency corner lamp
    this.emergencyLight = new THREE.PointLight("#ff8b3d", 0.65, 4.5, 1.6);
    this.emergencyLight.position.set(0.85, 2.15, -0.75);
    this.scene.add(this.emergencyLight);

    // Corridor fluorescent pools
    this.corridorLight1 = new THREE.PointLight("#b6e6d8", 3.4, 11.5, 1.35);
    this.corridorLight1.position.set(0, 2.55, -3.4);
    this.scene.add(this.corridorLight1);

    this.corridorLight2 = new THREE.PointLight("#86b8ac", 2.4, 14, 1.35);
    this.corridorLight2.position.set(0, 2.55, -8.5);
    this.scene.add(this.corridorLight2);

    // Deep red emergency strobe for blackout / basement tension
    this.corridorRedLight = new THREE.PointLight("#ff2424", 0, 14, 1.25);
    this.corridorRedLight.position.set(0, 2.4, -4.6);
    this.scene.add(this.corridorRedLight);
  }

  private buildElevatorCab(): void {
    const steelTex = makeSteelTexture();
    const steelMat = new THREE.MeshStandardMaterial({
      map: steelTex,
      roughness: 0.46,
      metalness: 0.68,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: "#222729",
      roughness: 0.55,
      metalness: 0.72,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      color: "#202424",
      roughness: 0.85,
      metalness: 0.15,
    });

    const cab = new THREE.Group();

    // Floor & ceiling
    const floor = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.1, 2.5), floorMat);
    floor.position.set(0, -0.05, 0.2);
    cab.add(floor);

    // Threshold metallic sill
    const sill = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.04, 0.22), darkMetal);
    sill.position.set(0, 0.01, -1.0);
    cab.add(sill);

    const ceil = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.1, 2.5), darkMetal);
    ceil.position.set(0, 2.58, 0.2);
    cab.add(ceil);

    // Caged fluorescent tube on ceiling
    this.cabEmissiveMat = new THREE.MeshStandardMaterial({
      color: "#e6fff7",
      emissive: "#a8f0dc",
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    const tube = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 0.18), this.cabEmissiveMat);
    tube.position.set(0, 2.49, 0.15);
    cab.add(tube);

    // Side & back walls
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.6, 2.5), steelMat);
    leftWall.position.set(-1.17, 1.28, 0.2);
    cab.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.6, 2.5), steelMat);
    rightWall.position.set(1.17, 1.28, 0.2);
    cab.add(rightWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.6, 0.1), steelMat);
    backWall.position.set(0, 1.28, 1.48);
    cab.add(backWall);

    // Front doorframe pillars + lintel
    const leftFrame = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 0.22), darkMetal);
    leftFrame.position.set(-1.02, 1.28, -1.02);
    cab.add(leftFrame);

    const rightFrame = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.6, 0.22), darkMetal);
    rightFrame.position.set(1.02, 1.28, -1.02);
    cab.add(rightFrame);

    const topLintel = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.44, 0.24), darkMetal);
    topLintel.position.set(0, 2.38, -1.02);
    cab.add(topLintel);

    // Overhead LED Floor Display on top lintel (clearly visible in portrait view!)
    const ledHousing = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 0.08), new THREE.MeshStandardMaterial({ color: "#0e1112", roughness: 0.4, metalness: 0.8 }));
    ledHousing.position.set(0, 2.32, -0.89);
    cab.add(ledHousing);

    const ledScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.19),
      new THREE.MeshBasicMaterial({ map: this.floorLedTex })
    );
    ledScreen.position.set(0, 2.32, -0.848);
    cab.add(ledScreen);

    // Left handrail + hospital safety plaque
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.9, 10), steelMat);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(-1.04, 1.02, 0.12);
    cab.add(rail);

    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 0.28),
      new THREE.MeshStandardMaterial({ map: makePlaqueTexture(), roughness: 0.5, metalness: 0.3 })
    );
    plaque.rotation.y = Math.PI / 2;
    plaque.position.set(-1.11, 1.56, -0.25);
    cab.add(plaque);

    // Right-side tactile Elevator Control Panel
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.3), darkMetal);
    panel.position.set(1.09, 1.32, -0.58);
    cab.add(panel);

    const btnMatOff = new THREE.MeshStandardMaterial({ color: "#3d4447", emissive: "#1f2426", emissiveIntensity: 0.4 });
    const btnMatRed = new THREE.MeshStandardMaterial({ color: "#ff4040", emissive: "#ff2020", emissiveIntensity: 2.0 });
    const btnMatAmber = new THREE.MeshStandardMaterial({ color: "#ffbe55", emissive: "#ff9b24", emissiveIntensity: 1.5 });

    for (let i = 0; i < 6; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const btn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.022, 0.022, 0.025, 12),
        i === 5 ? btnMatRed : i === 4 ? btnMatAmber : btnMatOff
      );
      btn.rotation.z = Math.PI / 2;
      btn.position.set(1.055, 1.5 - row * 0.11, -0.63 + col * 0.1);
      cab.add(btn);
    }

    this.scene.add(cab);
  }

  private buildDoors(): void {
    const doorTex = makeHazardDoorTexture();
    const doorMat = new THREE.MeshStandardMaterial({
      map: doorTex,
      roughness: 0.48,
      metalness: 0.65,
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: "#6b8882",
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.32,
    });

    const makeHalf = (side: -1 | 1): THREE.Group => {
      const g = new THREE.Group();
      // Main steel panel (width 0.88, height 2.18)
      const upper = new THREE.Mesh(new THREE.BoxGeometry(0.88, 2.18, 0.08), doorMat);
      upper.position.set(side * 0.44, 1.09, 0);
      g.add(upper);

      // Narrow wired-glass vision slit near center edge
      const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.68), glassMat);
      slit.position.set(side * 0.16, 1.52, 0.042);
      g.add(slit);

      // Rubber bumper edge
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 2.18, 0.09),
        new THREE.MeshStandardMaterial({ color: "#121415", roughness: 0.9 })
      );
      edge.position.set(side * 0.015, 1.09, 0);
      g.add(edge);

      g.position.set(0, 0, -1.03);
      return g;
    };

    this.doorLeft = makeHalf(-1);
    this.doorRight = makeHalf(1);
    this.scene.add(this.doorLeft);
    this.scene.add(this.doorRight);
  }

  private buildCorridor(): void {
    const corridor = new THREE.Group();
    const floorTex = makeLinoleumTexture();
    const wallTex = makeHospitalWallTexture();

    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.36,
      metalness: 0.18,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.78,
      metalness: 0.06,
    });
    const ceilMat = new THREE.MeshStandardMaterial({
      color: "#222927",
      roughness: 0.9,
    });

    // Corridor floor (z from -1.1 to -18)
    const cFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 18), floorMat);
    cFloor.rotation.x = -Math.PI / 2;
    cFloor.position.set(0, 0, -10.0);
    corridor.add(cFloor);

    // Corridor ceiling
    const cCeil = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 18), ceilMat);
    cCeil.rotation.x = Math.PI / 2;
    cCeil.position.set(0, 2.85, -10.0);
    corridor.add(cCeil);

    // Left & right corridor walls
    const lWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.85), wallMat);
    lWall.rotation.y = Math.PI / 2;
    lWall.position.set(-2.05, 1.425, -10.0);
    corridor.add(lWall);

    const rWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 2.85), wallMat);
    rWall.rotation.y = -Math.PI / 2;
    rWall.position.set(2.05, 1.425, -10.0);
    corridor.add(rWall);

    // Far end dark doorway wall
    const endWall = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.85), wallMat);
    endWall.position.set(0, 1.425, -18.5);
    corridor.add(endWall);

    // Ceiling fluorescent lamps down the hall
    const lampMat = new THREE.MeshBasicMaterial({ color: "#c9f7e8" });
    [-3.4, -7.8, -12.5].forEach((z) => {
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.22), lampMat);
      fixture.position.set(0, 2.81, z);
      corridor.add(fixture);
    });

    // Hanging Wing / Exit Sign
    this.wingSignMat = new THREE.MeshBasicMaterial({ map: makeSignTexture("BANGSAL 6") });
    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.34, 0.06), this.wingSignMat);
    signBoard.position.set(0, 2.48, -4.4);
    corridor.add(signBoard);

    // Hospital doorway frames along side walls
    const doorFrameMat = new THREE.MeshStandardMaterial({ color: "#202b27", roughness: 0.7 });
    [-4.8, -9.2, -13.5].forEach((z) => {
      const ld = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.15, 1.05), doorFrameMat);
      ld.position.set(-1.99, 1.075, z);
      corridor.add(ld);
      const rd = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.15, 1.05), doorFrameMat);
      rd.position.set(1.99, 1.075, z);
      corridor.add(rd);
    });

    // Prop: IV Stand on left corridor side
    const ivGroup = new THREE.Group();
    const chrome = new THREE.MeshStandardMaterial({ color: "#8c9c99", metalness: 0.85, roughness: 0.3 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.85, 8), chrome);
    pole.position.y = 0.925;
    ivGroup.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.04, 8), chrome);
    base.position.y = 0.04;
    ivGroup.add(base);
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.22, 0.05),
      new THREE.MeshStandardMaterial({ color: "#b6ded5", transparent: true, opacity: 0.72 })
    );
    bag.position.set(0.1, 1.68, 0);
    ivGroup.add(bag);
    ivGroup.position.set(-1.38, 0, -3.9);
    corridor.add(ivGroup);

    // Prop: Abandoned wheelchair silhouette on right side further down
    const wc = new THREE.Group();
    const darkPipe = new THREE.MeshStandardMaterial({ color: "#2d3534", metalness: 0.6, roughness: 0.5 });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.06, 0.5), new THREE.MeshStandardMaterial({ color: "#1d2221", roughness: 0.85 }));
    seat.position.y = 0.52;
    wc.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.55, 0.06), new THREE.MeshStandardMaterial({ color: "#1d2221", roughness: 0.85 }));
    back.position.set(0, 0.82, -0.22);
    wc.add(back);
    [-0.31, 0.31].forEach((wx) => {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.028, 8, 20), darkPipe);
      wheel.rotation.y = Math.PI / 2;
      wheel.position.set(wx, 0.34, -0.02);
      wc.add(wheel);
    });
    wc.position.set(1.22, 0, -6.2);
    wc.rotation.y = -0.45;
    corridor.add(wc);

    // Wall-mounted red emergency alarm box on left corridor wall
    const alarm = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.22, 0.18),
      new THREE.MeshStandardMaterial({ color: "#a81d1d", emissive: "#5c0c0c", emissiveIntensity: 0.9, roughness: 0.4 })
    );
    alarm.position.set(-1.98, 1.38, -2.9);
    corridor.add(alarm);

    // Subtle glossy damp puddle on corridor linoleum
    const puddle = new THREE.Mesh(
      new THREE.CircleGeometry(0.75, 20),
      new THREE.MeshStandardMaterial({ color: "#15211e", roughness: 0.08, metalness: 0.65, transparent: true, opacity: 0.65 })
    );
    puddle.rotation.x = -Math.PI / 2;
    puddle.scale.set(1.3, 0.85, 1);
    puddle.position.set(-0.35, 0.008, -3.5);
    corridor.add(puddle);

    this.scene.add(corridor);
  }

  private buildSafeCard(): void {
    this.safeCardGroup = new THREE.Group();

    // Small stainless medical tray cart holding the glowing Kartu Akses
    const cartMat = new THREE.MeshStandardMaterial({ color: "#5f6e6b", metalness: 0.72, roughness: 0.35 });
    const topTray = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.05, 0.52), cartMat);
    topTray.position.y = 0.86;
    this.safeCardGroup.add(topTray);

    const botTray = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.04, 0.48), cartMat);
    botTray.position.y = 0.25;
    this.safeCardGroup.add(botTray);

    [[-0.34, -0.22], [0.34, -0.22], [-0.34, 0.22], [0.34, 0.22]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.86, 8), cartMat);
      leg.position.set(lx, 0.43, lz);
      this.safeCardGroup.add(leg);
    });

    // Glowing cyan/emerald magnetic Kartu Akses
    const cardTex = makeCardTexture(false);
    const cardMat = new THREE.MeshStandardMaterial({
      map: cardTex,
      emissiveMap: cardTex,
      emissive: "#28f5b8",
      emissiveIntensity: 1.45,
      roughness: 0.2,
      metalness: 0.2,
    });
    this.cardMesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.23, 0.02), cardMat);
    this.cardMesh.position.set(0, 1.15, 0);
    this.safeCardGroup.add(this.cardMesh);

    // Pulsing beacon ring around the card
    this.cardRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.014, 10, 28),
      new THREE.MeshBasicMaterial({ color: "#38ffbe", transparent: true, opacity: 0.85 })
    );
    this.cardRing.position.set(0, 1.15, 0);
    this.safeCardGroup.add(this.cardRing);

    // Optional bonus fuse capsule beside card
    this.bonusFuseMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: "#ffd369", emissive: "#ff9e22", emissiveIntensity: 1.8 })
    );
    this.bonusFuseMesh.position.set(0.25, 0.96, 0.06);
    this.bonusFuseMesh.visible = false;
    this.safeCardGroup.add(this.bonusFuseMesh);

    this.cardLight = new THREE.PointLight("#22f5b2", 2.8, 5.2, 1.4);
    this.cardLight.position.set(0, 1.25, 0.25);
    this.safeCardGroup.add(this.cardLight);

    this.safeCardGroup.position.set(0, 0, -2.65);
    this.safeCardGroup.visible = false;
    this.scene.add(this.safeCardGroup);
  }

  private buildAnomalies(): void {
    this.anomalyRoot = new THREE.Group();
    this.scene.add(this.anomalyRoot);

    const eyeMat = new THREE.MeshBasicMaterial({ color: "#e8fff8" });
    const redEyeMat = new THREE.MeshBasicMaterial({ color: "#ff3838" });
    const gownTex = makeGownTexture();
    const gownMat = new THREE.MeshStandardMaterial({ map: gownTex, roughness: 0.94, metalness: 0.04 });
    const darkSkin = new THREE.MeshStandardMaterial({ color: "#121515", roughness: 0.9 });
    const paleSkin = new THREE.MeshStandardMaterial({ color: "#76827c", roughness: 0.82 });
    const hairMat = new THREE.MeshStandardMaterial({ color: "#090b0b", roughness: 0.96 });

    // 1) Ward Figure (haunting tattered hospital patient silhouette with hunched shoulders, long hair & reaching hands)
    this.wardFigure = new THREE.Group();
    // Dark shadow pool under feet
    const shadowPool = new THREE.Mesh(
      new THREE.CircleGeometry(0.58, 18),
      new THREE.MeshBasicMaterial({ color: "#030505", transparent: true, opacity: 0.72 })
    );
    shadowPool.rotation.x = -Math.PI / 2;
    shadowPool.position.y = 0.012;
    this.wardFigure.add(shadowPool);

    // Tattered layered gown skirt + gaunt upper torso + hunched shoulders
    const wLower = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.36, 1.05, 14), gownMat);
    wLower.position.set(0, 0.56, 0);
    this.wardFigure.add(wLower);
    const wUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.58, 12), gownMat);
    wUpper.position.set(0, 1.34, 0.04);
    wUpper.rotation.x = 0.12;
    this.wardFigure.add(wUpper);
    const wShoulders = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.22), gownMat);
    wShoulders.position.set(0, 1.56, 0.06);
    wShoulders.rotation.z = -0.08;
    this.wardFigure.add(wShoulders);

    // Gaunt neck + tilted hollow head + tangled dark hair strands
    const wNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.16, 8), paleSkin);
    wNeck.position.set(0.02, 1.69, 0.09);
    wNeck.rotation.z = -0.22;
    this.wardFigure.add(wNeck);

    const wHeadGroup = new THREE.Group();
    wHeadGroup.position.set(0.05, 1.84, 0.12);
    wHeadGroup.rotation.z = -0.3;
    wHeadGroup.rotation.x = 0.14;
    const wSkull = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 14), darkSkin);
    wSkull.scale.set(0.88, 1.16, 0.96);
    wHeadGroup.add(wSkull);
    // Sunken face mask + pale glowing pinprick eyes
    const wFace = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 12), new THREE.MeshStandardMaterial({ color: "#2d3331", roughness: 0.92 }));
    wFace.scale.set(0.82, 1.05, 0.5);
    wFace.position.set(0, -0.01, 0.09);
    wHeadGroup.add(wFace);
    [-0.046, 0.046].forEach((ex) => {
      const socket = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), hairMat);
      socket.position.set(ex, 0.02, 0.13);
      wHeadGroup.add(socket);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), eyeMat);
      eye.position.set(ex, 0.02, 0.152);
      wHeadGroup.add(eye);
    });
    // Straggly dark hair strands hanging down sides of face
    [-0.12, -0.09, 0.09, 0.12, 0].forEach((hx, idx) => {
      const strand = new THREE.Mesh(new THREE.BoxGeometry(0.045, idx === 4 ? 0.24 : 0.42, 0.06), hairMat);
      strand.position.set(hx, idx === 4 ? 0.12 : -0.05, idx === 4 ? -0.06 : 0.03);
      strand.rotation.z = hx * 0.6;
      wHeadGroup.add(strand);
    });
    this.wardFigure.add(wHeadGroup);

    // Jointed gaunt arms with tattered sleeves & pale reaching hands
    [-1, 1].forEach((side) => {
      const armGrp = new THREE.Group();
      armGrp.position.set(side * 0.28, 1.54, 0.08);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.36, 8), gownMat);
      sleeve.position.set(side * 0.03, -0.16, 0.04);
      sleeve.rotation.x = -0.25;
      armGrp.add(sleeve);
      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.44, 8), paleSkin);
      forearm.position.set(side * 0.05, -0.46, 0.22);
      forearm.rotation.x = -0.65;
      armGrp.add(forearm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), paleSkin);
      hand.scale.set(0.8, 1.35, 0.6);
      hand.position.set(side * 0.05, -0.64, 0.38);
      armGrp.add(hand);
      this.wardFigure.add(armGrp);
    });

    // Subtle eerie rim backlight behind the ward figure
    const wGlow = new THREE.PointLight("#ff3c3c", 1.5, 4.6);
    wGlow.position.set(0, 1.75, -0.45);
    this.wardFigure.add(wGlow);
    this.anomalyRoot.add(this.wardFigure);

    // 2) Rolling Gurney (hospital brankar draped in sheet with hunched shape rolling forward)
    this.rollingGurney = new THREE.Group();
    const gFrame = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.12, 1.85), new THREE.MeshStandardMaterial({ color: "#4e5c5a", metalness: 0.7, roughness: 0.4 }));
    gFrame.position.y = 0.78;
    this.rollingGurney.add(gFrame);
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.22, 1.72), gownMat);
    sheet.position.y = 0.94;
    this.rollingGurney.add(sheet);
    const lump = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), gownMat);
    lump.scale.set(0.9, 1.25, 1.1);
    lump.position.set(0, 1.22, 0.22);
    this.rollingGurney.add(lump);
    [-0.07, 0.07].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), redEyeMat);
      eye.position.set(ex, 1.32, 0.56);
      this.rollingGurney.add(eye);
    });
    [[-0.38, -0.78], [0.38, -0.78], [-0.38, 0.78], [0.38, 0.78]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.78, 8), darkSkin);
      leg.position.set(lx, 0.39, lz);
      this.rollingGurney.add(leg);
    });
    const gLight = new THREE.PointLight("#ff5238", 1.4, 4.5);
    gLight.position.set(0, 1.45, 0.95);
    this.rollingGurney.add(gLight);
    this.anomalyRoot.add(this.rollingGurney);

    // 3) Faceless Nurse (rigid vintage uniform + nurse cap + void face + surgical red backlight)
    this.facelessNurse = new THREE.Group();
    const nSkirt = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.38, 12), gownMat);
    nSkirt.position.y = 0.74;
    this.facelessNurse.add(nSkirt);
    const nTorso = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.54, 0.24), gownMat);
    nTorso.position.y = 1.42;
    this.facelessNurse.add(nTorso);
    const nHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), darkSkin);
    nHead.position.y = 1.84;
    this.facelessNurse.add(nHead);
    const nCap = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.14), gownMat);
    nCap.position.set(0, 2.02, -0.02);
    this.facelessNurse.add(nCap);
    const nCross = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.02), redEyeMat);
    nCross.position.set(0, 2.02, 0.06);
    this.facelessNurse.add(nCross);
    const nBack = new THREE.PointLight("#ff2b3b", 2.1, 5.0);
    nBack.position.set(0, 1.75, -0.5);
    this.facelessNurse.add(nBack);
    this.anomalyRoot.add(this.facelessNurse);

    // 4) Ceiling Crawler (clinging near upper ceiling/doorframe peering down)
    this.ceilingCrawler = new THREE.Group();
    const cBody = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), darkSkin);
    cBody.scale.set(1.2, 0.65, 1.5);
    cBody.position.set(0, 2.48, 0);
    this.ceilingCrawler.add(cBody);
    const cHead = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 12), darkSkin);
    cHead.position.set(0, 2.26, 0.32);
    this.ceilingCrawler.add(cHead);
    [-0.06, 0.06].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), eyeMat);
      eye.position.set(ex, 2.22, 0.48);
      this.ceilingCrawler.add(eye);
    });
    [-0.45, 0.45, -0.32, 0.32].forEach((lx, i) => {
      const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 1.05, 8), darkSkin);
      limb.position.set(lx, 2.42, i < 2 ? 0.15 : -0.35);
      limb.rotation.z = lx < 0 ? -0.95 : 0.95;
      this.ceilingCrawler.add(limb);
    });
    const cLight = new THREE.PointLight("#d8ffec", 1.1, 3.8);
    cLight.position.set(0, 2.1, 0.65);
    this.ceilingCrawler.add(cLight);
    this.anomalyRoot.add(this.ceilingCrawler);

    // 5) Trap Card (red-glitched decoy card + lurking head & glowing eyes peeking behind cart!)
    this.trapCardGroup = new THREE.Group();
    const tCart = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.86, 0.52), new THREE.MeshStandardMaterial({ color: "#4d5654", metalness: 0.65, roughness: 0.45 }));
    tCart.position.y = 0.43;
    this.trapCardGroup.add(tCart);
    const trapTex = makeCardTexture(true);
    const tCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.23, 0.02),
      new THREE.MeshStandardMaterial({ map: trapTex, emissiveMap: trapTex, emissive: "#ff2434", emissiveIntensity: 1.55 })
    );
    tCard.position.set(0, 1.15, 0);
    this.trapCardGroup.add(tCard);
    const tRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.25, 0.016, 10, 28),
      new THREE.MeshBasicMaterial({ color: "#ff3344" })
    );
    tRing.position.set(0, 1.15, 0);
    this.trapCardGroup.add(tRing);
    // Lurking head peeking right behind the cart!
    const lurkHead = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), darkSkin);
    lurkHead.position.set(0.18, 1.56, -0.52);
    this.trapCardGroup.add(lurkHead);
    [-0.06, 0.06].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), redEyeMat);
      eye.position.set(0.18 + ex, 1.58, -0.32);
      this.trapCardGroup.add(eye);
    });
    const tLight = new THREE.PointLight("#ff2636", 2.8, 5.2);
    tLight.position.set(0, 1.35, 0.35);
    this.trapCardGroup.add(tLight);
    this.anomalyRoot.add(this.trapCardGroup);

    // 6) Blackout Stalker (looming dark silhouette rushing through crimson strobe)
    this.blackoutStalker = new THREE.Group();
    const bBody = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 1.95, 10), darkSkin);
    bBody.position.y = 0.98;
    this.blackoutStalker.add(bBody);
    const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), darkSkin);
    bHead.position.y = 2.08;
    this.blackoutStalker.add(bHead);
    [-0.075, 0.075].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), redEyeMat);
      eye.position.set(ex, 2.1, 0.2);
      this.blackoutStalker.add(eye);
    });
    this.anomalyRoot.add(this.blackoutStalker);

    this.hideAllAnomalies();
  }

  private hideAllAnomalies(): void {
    this.wardFigure.visible = false;
    this.rollingGurney.visible = false;
    this.facelessNurse.visible = false;
    this.ceilingCrawler.visible = false;
    this.trapCardGroup.visible = false;
    this.blackoutStalker.visible = false;
  }

  updateFloorLed(label: string, alert: boolean): void {
    const ctx = this.floorLedCanvas.getContext("2d")!;
    ctx.fillStyle = "#080909";
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = alert ? "#5a1414" : "#22302c";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 88);
    ctx.fillStyle = alert ? "#ff3b3b" : "#ff683b";
    ctx.font = "bold 54px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 128, 50);
    this.floorLedTex.needsUpdate = true;
  }

  applyScenario(sc: FloorScenario): void {
    this.updateFloorLed(sc.floorLabel, !sc.isSafe);
    this.wingSignMat.map?.dispose();
    this.wingSignMat.map = makeSignTexture(
      sc.wingName,
      sc.anomaly === "blackout-stalker" ? "#3b0a0a" : "#0b3d28",
      sc.anomaly === "blackout-stalker" ? "#ff5c5c" : "#7affc2"
    );
    this.wingSignMat.needsUpdate = true;

    this.hideAllAnomalies();
    this.activeAnomaly = sc.anomaly;
    this.anomalyProgress = 0;

    this.safeCardGroup.visible = sc.isSafe;
    this.bonusFuseMesh.visible = sc.isSafe && sc.hasBonusFuse;

    if (!sc.isSafe) {
      if (sc.anomaly === "ward-figure") this.wardFigure.visible = true;
      else if (sc.anomaly === "rolling-gurney") this.rollingGurney.visible = true;
      else if (sc.anomaly === "faceless-nurse") this.facelessNurse.visible = true;
      else if (sc.anomaly === "ceiling-crawler") this.ceilingCrawler.visible = true;
      else if (sc.anomaly === "trap-card") this.trapCardGroup.visible = true;
      else if (sc.anomaly === "blackout-stalker") this.blackoutStalker.visible = true;
    }
  }

  update(dt: number): void {
    this.clock += dt;

    // Smooth bi-parting doors
    const speed = this.targetDoorOpen < this.doorOpenAmount ? 5.2 : 2.35;
    this.doorOpenAmount += (this.targetDoorOpen - this.doorOpenAmount) * Math.min(1, dt * speed);
    const slide = this.doorOpenAmount * 0.72;
    this.doorLeft.position.x = -slide;
    this.doorRight.position.x = slide;

    // Fluorescent flicker & emergency blackout lighting
    const isBlackout = this.activeAnomaly === "blackout-stalker" && this.doorOpenAmount > 0.25;
    const flickNoise = Math.sin(this.clock * 31) * Math.sin(this.clock * 13.7);
    const flickDip = flickNoise > (1 - this.flickerLevel * 0.45) ? 0.35 : 1.0;

    this.cabLight.intensity = (this.descending ? 2.2 : 2.8) * flickDip;
    this.cabEmissiveMat.emissiveIntensity = 1.6 * flickDip;
    this.emergencyLight.intensity = 0.55 + Math.sin(this.clock * 3.5) * 0.18;

    if (isBlackout) {
      this.corridorLight1.intensity = 0.15;
      this.corridorLight2.intensity = 0.08;
      this.corridorRedLight.intensity = 3.2 + Math.sin(this.clock * 11) * 1.4;
    } else {
      this.corridorLight1.intensity = 3.4 * flickDip;
      this.corridorLight2.intensity = 2.4;
      this.corridorRedLight.intensity = this.activeAnomaly !== "none" ? 0.65 : 0;
    }

    // Animate glowing safe Kartu Akses
    if (this.safeCardGroup.visible) {
      this.cardMesh.rotation.y = Math.sin(this.clock * 2.0) * 0.36;
      this.cardMesh.position.y = 1.16 + Math.sin(this.clock * 3.2) * 0.045;
      this.cardRing.rotation.z = -this.clock * 1.1;
      const pulse = 1 + Math.sin(this.clock * 4.5) * 0.08;
      this.cardRing.scale.set(pulse, pulse, 1);
      this.cardLight.intensity = 2.4 + Math.sin(this.clock * 4.5) * 0.6;
    }

    // Animate active anomaly approaching the threshold
    const p = this.anomalyProgress; // 0 -> 1
    if (this.wardFigure.visible) {
      this.wardFigure.position.set(Math.sin(this.clock * 7) * 0.04, 0, -5.2 + p * 3.9);
      this.wardFigure.rotation.z = Math.sin(this.clock * 3.5) * 0.05;
    }
    if (this.rollingGurney.visible) {
      this.rollingGurney.position.set(Math.sin(this.clock * 12) * 0.03, 0, -6.2 + p * 4.65);
    }
    if (this.facelessNurse.visible) {
      // Jerky step-closer motion
      const stepped = Math.floor(p * 6) / 6;
      this.facelessNurse.position.set(Math.sin(stepped * 10) * 0.14, 0, -5.0 + stepped * 3.7);
    }
    if (this.ceilingCrawler.visible) {
      this.ceilingCrawler.position.set(Math.sin(this.clock * 5) * 0.08, -p * 0.55, -4.4 + p * 3.15);
    }
    if (this.trapCardGroup.visible) {
      this.trapCardGroup.position.set(0, 0, -2.65 + p * 1.25);
    }
    if (this.blackoutStalker.visible) {
      this.blackoutStalker.position.set(0, 0, -6.4 + p * 5.15);
    }

    // Camera motion: cable vibration during descent, lunge on card grab, shake on slam/jumpscare
    this.cameraShake = Math.max(0, this.cameraShake - dt * 2.8);
    const vib = this.descending ? 0.008 : 0.002;
    const sx = (Math.random() - 0.5) * (vib + this.cameraShake * 0.09);
    const sy = (Math.random() - 0.5) * (vib + this.cameraShake * 0.09);
    const breathe = Math.sin(this.clock * 1.9) * 0.012;

    const lungeZ = -this.cameraLunge * 1.65;
    this.camera.position.set(sx, 1.56 + breathe + sy, 1.24 + lungeZ);
    this.camera.lookAt(
      sx * 2,
      this.jumpscareActive ? 1.68 : 1.38 - this.cameraLunge * 0.12,
      -4.5
    );

    this.renderer.render(this.scene, this.camera);
  }
}
