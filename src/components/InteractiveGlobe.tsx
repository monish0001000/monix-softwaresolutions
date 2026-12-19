import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  Globe2, Zap, Radio, MapPin, Compass, RotateCw,
  Activity, ShieldCheck, Clock, ExternalLink, Sparkles
} from 'lucide-react';

interface CityHub {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  role: string;
  ping: string;
  isHQ?: boolean;
  color: string;
}

const GLOBAL_HUBS: CityHub[] = [
  {
    id: 'hq-india',
    name: 'Tiruvannamalai / Chennai',
    country: 'India',
    lat: 12.22,
    lon: 79.07,
    role: 'Global HQ & Core Architecture',
    ping: '1.2ms',
    isHQ: true,
    color: '#10B981',
  },
  {
    id: 'us-sf',
    name: 'San Francisco',
    country: 'United States',
    lat: 37.77,
    lon: -122.41,
    role: 'Silicon Valley AI & Cloud Gateway',
    ping: '12ms',
    color: '#00F2FE',
  },
  {
    id: 'us-nyc',
    name: 'New York',
    country: 'United States',
    lat: 40.71,
    lon: -74.0,
    role: 'Fintech & Enterprise SaaS PoP',
    ping: '18ms',
    color: '#00F2FE',
  },
  {
    id: 'uk-lon',
    name: 'London',
    country: 'United Kingdom',
    lat: 51.5,
    lon: -0.12,
    role: 'EMEA Enterprise Hub',
    ping: '22ms',
    color: '#6366F1',
  },
  {
    id: 'de-fra',
    name: 'Frankfurt',
    country: 'Germany',
    lat: 50.11,
    lon: 8.68,
    role: 'EU High-Throughput Edge',
    ping: '26ms',
    color: '#6366F1',
  },
  {
    id: 'ae-dxb',
    name: 'Dubai',
    country: 'UAE',
    lat: 25.2,
    lon: 55.27,
    role: 'MENA Enterprise Gateway',
    ping: '15ms',
    color: '#F59E0B',
  },
  {
    id: 'sg-sin',
    name: 'Singapore',
    country: 'Singapore',
    lat: 1.35,
    lon: 103.81,
    role: 'SE Asia Distributed Core',
    ping: '14ms',
    color: '#00F2FE',
  },
  {
    id: 'jp-tyo',
    name: 'Tokyo',
    country: 'Japan',
    lat: 35.67,
    lon: 139.65,
    role: 'East Asia AI & Robotics Hub',
    ping: '24ms',
    color: '#6366F1',
  },
  {
    id: 'au-syd',
    name: 'Sydney',
    country: 'Australia',
    lat: -33.86,
    lon: 151.2,
    role: 'Australasia Client Node',
    ping: '31ms',
    color: '#00F2FE',
  },
];

// World Landmass Polygons in [lat, lon]
const CONTINENT_POLYGONS: number[][][] = [
  // North America
  [
    [70, -165], [72, -130], [68, -85], [60, -65], [47, -53], [44, -66], [30, -81],
    [25, -80], [29, -89], [26, -97], [18, -95], [15, -92], [9, -79], [14, -87],
    [20, -105], [32, -117], [38, -123], [48, -125], [58, -136], [60, -150], [65, -168], [70, -165]
  ],
  // South America
  [
    [12, -72], [10, -62], [5, -52], [-2, -44], [-8, -35], [-18, -39], [-23, -42],
    [-34, -54], [-45, -65], [-55, -68], [-52, -75], [-40, -74], [-18, -71], [-5, -81], [2, -78], [9, -76], [12, -72]
  ],
  // Europe
  [
    [36, -6], [43, -9], [44, -1], [49, -1], [53, 5], [54, 10], [58, 6], [65, 12],
    [71, 28], [68, 45], [55, 38], [45, 30], [42, 28], [37, 15], [38, -1], [36, -6]
  ],
  // UK & Ireland
  [
    [50, -5], [58, -5], [58, -2], [51, 1], [50, -5]
  ],
  // Africa
  [
    [36, -5], [37, 10], [32, 25], [31, 32], [28, 34], [12, 44], [11, 51], [0, 42],
    [-11, 40], [-26, 33], [-34, 26], [-34, 18], [-23, 14], [-5, 12], [4, 9], [5, 1],
    [5, -3], [6, -11], [15, -17], [28, -13], [36, -5]
  ],
  // Madagascar
  [
    [-12, 49], [-16, 50], [-25, 47], [-25, 44], [-16, 44], [-12, 49]
  ],
  // Middle East / Arabia
  [
    [30, 35], [32, 40], [28, 50], [24, 57], [16, 54], [13, 45], [13, 43], [27, 35], [30, 35]
  ],
  // India (distinct triangle & subcontinent)
  [
    [8, 77.5], [10, 79.8], [13, 80.3], [16, 82.2], [21, 87], [22.5, 89], [26, 91],
    [28, 97], [27, 88], [31, 79], [35.5, 75], [34, 71], [24, 68.5], [21, 70], [15, 73.5], [8, 77.5]
  ],
  // Asia - Main / East / Siberia
  [
    [40, 45], [55, 55], [65, 70], [73, 80], [76, 110], [72, 140], [65, 170],
    [65, -170], [60, 163], [52, 142], [43, 132], [37, 124], [32, 121], [22, 114],
    [22, 108], [10, 105], [5, 103], [15, 96], [22, 91], [30, 85], [38, 75], [42, 50], [40, 45]
  ],
  // Japan
  [
    [31, 131], [36, 136], [43, 144], [45, 142], [35, 133], [31, 131]
  ],
  // Southeast Asia / Indonesia / Philippines
  [
    [-6, 106], [-8, 115], [-5, 120], [1, 125], [5, 115], [3, 108], [-6, 106]
  ],
  // Australia
  [
    [-11, 142], [-15, 145], [-24, 153], [-37, 150], [-38, 140], [-32, 132],
    [-35, 117], [-22, 114], [-17, 122], [-14, 127], [-12, 136], [-11, 142]
  ],
  // New Zealand
  [
    [-35, 173], [-41, 175], [-46, 168], [-44, 171], [-38, 177], [-35, 173]
  ]
];

function isPointInLand(lat: number, lon: number): boolean {
  for (let p = 0; p < CONTINENT_POLYGONS.length; p++) {
    const poly = CONTINENT_POLYGONS[p];
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][1], yi = poly[i][0];
      const xj = poly[j][1], yj = poly[j][0];
      const intersect = ((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    if (inside) return true;
  }
  return false;
}

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

interface InteractiveGlobeProps {
  className?: string;
  onSelectCity?: (city: CityHub) => void;
}

export const InteractiveGlobe: React.FC<InteractiveGlobeProps> = ({
  className = '',
  onSelectCity,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeCity, setActiveCity] = useState<CityHub>(GLOBAL_HUBS[0]);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoveredCity, setHoveredCity] = useState<CityHub | null>(null);

  // Internal 3D references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const globeGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Inertia & Interaction physics
  const pointerPosRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);
  const autoRotateRef = useRef<boolean>(true);
  autoRotateRef.current = autoRotate;

  // Pulse & Beacon time tracking
  const pulseParticlesRef = useRef<{ curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; speed: number; offset: number }[]>([]);
  const beaconRingsRef = useRef<{ mesh: THREE.Mesh; scale: number; maxScale: number }[]>([]);

  // Smoothly rotate globe towards target city
  const rotateToCity = useCallback((city: CityHub) => {
    setActiveCity(city);
    if (onSelectCity) onSelectCity(city);

    // Compute target Euler rotation so selected city faces the camera (+Z)
    const phi = (90 - city.lat) * (Math.PI / 180);
    const theta = (city.lon + 180) * (Math.PI / 180);

    const targetX = phi - Math.PI / 2;
    const targetY = -theta + Math.PI / 2;

    targetRotationRef.current = { x: targetX, y: targetY };
    velocityRef.current = { x: 0, y: 0 };
  }, [onSelectCity]);

  useEffect(() => {
    const mountEl = mountRef.current;
    const canvas = canvasRef.current;
    if (!mountEl || !canvas) return;

    const width = mountEl.clientWidth || 400;
    const height = mountEl.clientHeight || 380;
    const GLOBE_RADIUS = 100;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = width < 480 ? 300 : 260;
    cameraRef.current = camera;

    // 2. WebGL Renderer with High-DPI support
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    rendererRef.current = renderer;

    // 3. Globe Root Pivot Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);
    globeGroupRef.current = globeGroup;

    // Initial orientation: Face India HQ slightly towards the viewer
    globeGroup.rotation.x = 0.25;
    globeGroup.rotation.y = -2.1;

    // 4. Base Dark Obsidian Sphere (Blocks Backside Points)
    const baseSphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.992, 48, 48);
    const baseSphereMat = new THREE.MeshBasicMaterial({
      color: 0x07090e,
      transparent: true,
      opacity: 0.96,
    });
    const baseSphere = new THREE.Mesh(baseSphereGeo, baseSphereMat);
    globeGroup.add(baseSphere);

    // 5. High-Tech Cyber Graticule Wireframe Lines (Equator, Tropics, Meridians)
    const graticuleMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.12,
    });

    // Latitude circles
    [-60, -30, 0, 30, 60].forEach((lat) => {
      const circlePoints: THREE.Vector3[] = [];
      for (let lon = -180; lon <= 180; lon += 5) {
        circlePoints.push(latLonToVector3(lat, lon, GLOBE_RADIUS * 0.996));
      }
      const circleGeo = new THREE.BufferGeometry().setFromPoints(circlePoints);
      const circleLine = new THREE.Line(circleGeo, graticuleMat);
      globeGroup.add(circleLine);
    });

    // Longitude meridians
    [-120, -60, 0, 60, 120, 180].forEach((lon) => {
      const meridianPoints: THREE.Vector3[] = [];
      for (let lat = -80; lat <= 80; lat += 4) {
        meridianPoints.push(latLonToVector3(lat, lon, GLOBE_RADIUS * 0.996));
      }
      const meridianGeo = new THREE.BufferGeometry().setFromPoints(meridianPoints);
      const meridianLine = new THREE.Line(meridianGeo, graticuleMat);
      globeGroup.add(meridianLine);
    });

    // 6. Dot-Matrix Continents Point Cloud
    const landPositions: number[] = [];
    const landColors: number[] = [];
    const colorCyan = new THREE.Color(0x00f2fe);
    const colorIndigo = new THREE.Color(0x6366f1);
    const colorWhite = new THREE.Color(0xf8fafc);

    // Dense grid sampling: 180 longitudes x 90 latitudes
    for (let lat = -80; lat <= 82; lat += 2.2) {
      // Scale longitude step by cosine of latitude to maintain even spherical density
      const lonStep = Math.max(2.2 / Math.cos((lat * Math.PI) / 180), 2.2);
      for (let lon = -180; lon <= 180; lon += lonStep) {
        if (isPointInLand(lat, lon)) {
          const pt = latLonToVector3(lat, lon, GLOBE_RADIUS);
          landPositions.push(pt.x, pt.y, pt.z);

          // Subtle neon gradient across the point cloud
          const isIndiaSubcontinent = lat >= 8 && lat <= 32 && lon >= 68 && lon <= 90;
          if (isIndiaSubcontinent) {
            landColors.push(colorWhite.r, colorWhite.g, colorWhite.b);
          } else if (Math.random() > 0.4) {
            landColors.push(colorCyan.r, colorCyan.g, colorCyan.b);
          } else {
            landColors.push(colorIndigo.r, colorIndigo.g, colorIndigo.b);
          }
        }
      }
    }

    const landGeo = new THREE.BufferGeometry();
    landGeo.setAttribute('position', new THREE.Float32BufferAttribute(landPositions, 3));
    landGeo.setAttribute('color', new THREE.Float32BufferAttribute(landColors, 3));

    // Custom circle texture for soft glowing dots
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 32;
    dotCanvas.height = 32;
    const dotCtx = dotCanvas.getContext('2d');
    if (dotCtx) {
      const gradient = dotCtx.createRadialGradient(16, 16, 2, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.4, 'rgba(0, 242, 254, 0.9)');
      gradient.addColorStop(0.9, 'rgba(99, 102, 241, 0.3)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      dotCtx.fillStyle = gradient;
      dotCtx.fillRect(0, 0, 32, 32);
    }
    const dotTexture = new THREE.CanvasTexture(dotCanvas);

    const landMat = new THREE.PointsMaterial({
      size: width < 480 ? 2.8 : 3.2,
      map: dotTexture,
      transparent: true,
      opacity: 0.92,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const landPointsMesh = new THREE.Points(landGeo, landMat);
    globeGroup.add(landPointsMesh);

    // 7. Glowing Continent Coastlines
    CONTINENT_POLYGONS.forEach((poly) => {
      const polyPts = poly.map(([lat, lon]) => latLonToVector3(lat, lon, GLOBE_RADIUS * 1.002));
      const lineGeo = new THREE.BufferGeometry().setFromPoints(polyPts);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.4,
      });
      const lineLoop = new THREE.LineLoop(lineGeo, lineMat);
      globeGroup.add(lineLoop);
    });

    // 8. Atmospheric Glow / Fresnel Halo Shader
    const atmosphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.15, 40, 40);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
          vec3 cyanColor = vec3(0.0, 0.95, 1.0);
          vec3 indigoColor = vec3(0.39, 0.40, 0.95);
          vec3 atmosphereColor = mix(cyanColor, indigoColor, vNormal.y * 0.5 + 0.5);
          gl_FragColor = vec4(atmosphereColor, intensity * 0.75);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // 9. Floating Outer Cyber Telemetry Ring
    const orbitalRingGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.28, GLOBE_RADIUS * 1.29, 64);
    const orbitalRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    const orbitalRing = new THREE.Mesh(orbitalRingGeo, orbitalRingMat);
    orbitalRing.rotation.x = Math.PI / 2.3;
    globeGroup.add(orbitalRing);

    // 10. City Hub Pins & Beacons
    const hqHub = GLOBAL_HUBS.find((h) => h.isHQ) || GLOBAL_HUBS[0];
    const hqVector = latLonToVector3(hqHub.lat, hqHub.lon, GLOBE_RADIUS);

    GLOBAL_HUBS.forEach((city) => {
      const cityVector = latLonToVector3(city.lat, city.lon, GLOBE_RADIUS);

      // Node marker sphere
      const markerGeo = new THREE.SphereGeometry(city.isHQ ? 2.5 : 1.8, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({
        color: city.isHQ ? 0x10b981 : 0x00f2fe,
      });
      const markerMesh = new THREE.Mesh(markerGeo, markerMat);
      markerMesh.position.copy(cityVector);
      globeGroup.add(markerMesh);

      // Pulsing Radar Rings
      const ringGeo = new THREE.RingGeometry(0.8, 2.6, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: city.isHQ ? 0x10b981 : 0x00f2fe,
        transparent: true,
        opacity: 0.8,
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(cityVector.clone().multiplyScalar(1.01));
      ringMesh.lookAt(cityVector.clone().multiplyScalar(2));
      globeGroup.add(ringMesh);

      beaconRingsRef.current.push({
        mesh: ringMesh,
        scale: 1,
        maxScale: city.isHQ ? 3.5 : 2.5,
      });

      // Special Vertical Laser Pin for MONIX HQ
      if (city.isHQ) {
        const pinPoints = [
          cityVector,
          cityVector.clone().add(cityVector.clone().normalize().multiplyScalar(14)),
        ];
        const pinGeo = new THREE.BufferGeometry().setFromPoints(pinPoints);
        const pinMat = new THREE.LineBasicMaterial({
          color: 0x10b981,
          linewidth: 2,
        });
        const pinLine = new THREE.Line(pinGeo, pinMat);
        globeGroup.add(pinLine);
      }

      // 11. Curved 3D Flight/Data Arcs connecting Global Gateways to MONIX HQ
      if (!city.isHQ) {
        const start = cityVector;
        const end = hqVector;
        const distance = start.distanceTo(end);

        // Calculate elevated midpoint along normal
        const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        const elevation = GLOBE_RADIUS + distance * 0.38;
        midPoint.normalize().multiplyScalar(elevation);

        const curve = new THREE.QuadraticBezierCurve3(start, midPoint, end);
        const curvePoints = curve.getPoints(45);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);
        const arcMat = new THREE.LineBasicMaterial({
          color: 0x00f2fe,
          transparent: true,
          opacity: 0.35,
        });
        const arcLine = new THREE.Line(arcGeo, arcMat);
        globeGroup.add(arcLine);

        // Traveling Light Pulse along each arc
        const pulseGeo = new THREE.SphereGeometry(1.2, 12, 12);
        const pulseMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.95,
        });
        const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
        pulseMesh.position.copy(start);
        globeGroup.add(pulseMesh);

        pulseParticlesRef.current.push({
          curve,
          mesh: pulseMesh,
          speed: 0.28 + Math.random() * 0.15,
          offset: Math.random(),
        });
      }
    });

    // 12. Fluid Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newW = entry.contentRect.width;
        const newH = entry.contentRect.height;
        if (newW && newH && rendererRef.current && cameraRef.current) {
          cameraRef.current.aspect = newW / newH;
          cameraRef.current.position.z = newW < 480 ? 300 : 260;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(mountEl);

    // 13. High-Performance 60-120FPS Render Loop with Physics
    let lastTime = performance.now();

    const animate = (time: number) => {
      animFrameRef.current = requestAnimationFrame(animate);

      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      // Handle Smooth Flight/Rotation to target city
      if (targetRotationRef.current && globeGroupRef.current) {
        const currentRot = globeGroupRef.current.rotation;
        const target = targetRotationRef.current;

        currentRot.x += (target.x - currentRot.x) * 0.08;
        currentRot.y += (target.y - currentRot.y) * 0.08;

        if (
          Math.abs(target.x - currentRot.x) < 0.002 &&
          Math.abs(target.y - currentRot.y) < 0.002
        ) {
          targetRotationRef.current = null;
        }
      } else if (globeGroupRef.current) {
        // Inertia damping when dragged
        if (!isDragging) {
          globeGroupRef.current.rotation.x += velocityRef.current.x;
          globeGroupRef.current.rotation.y += velocityRef.current.y;

          velocityRef.current.x *= 0.94;
          velocityRef.current.y *= 0.94;

          // Cap pitch to avoid flipping over poles
          globeGroupRef.current.rotation.x = Math.max(
            -Math.PI / 2.5,
            Math.min(Math.PI / 2.5, globeGroupRef.current.rotation.x)
          );

          // Gentle auto-rotation when idle
          if (
            autoRotateRef.current &&
            Math.abs(velocityRef.current.x) < 0.0001 &&
            Math.abs(velocityRef.current.y) < 0.0001
          ) {
            globeGroupRef.current.rotation.y += 0.0025;
          }
        }
      }

      // Animate Traveling Data Pulses
      const nowSec = time * 0.001;
      pulseParticlesRef.current.forEach((item) => {
        const t = (nowSec * item.speed + item.offset) % 1.0;
        const pos = item.curve.getPoint(t);
        item.mesh.position.copy(pos);
      });

      // Animate Pulsing Beacon Radar Rings
      beaconRingsRef.current.forEach((beacon) => {
        beacon.scale += 0.035;
        if (beacon.scale > beacon.maxScale) {
          beacon.scale = 1;
        }
        beacon.mesh.scale.set(beacon.scale, beacon.scale, 1);
        const mat = beacon.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, 1 - (beacon.scale - 1) / (beacon.maxScale - 1));
      });

      // Slowly counter-rotate the orbital ring for high-tech parallax
      orbitalRing.rotation.z += 0.001;

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    // Cleanup resources on unmount
    return () => {
      resizeObserver.disconnect();
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

      baseSphereGeo.dispose();
      baseSphereMat.dispose();
      landGeo.dispose();
      landMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      orbitalRingGeo.dispose();
      orbitalRingMat.dispose();
      dotTexture.dispose();

      renderer.dispose();
    };
  }, [isDragging]);

  // Pointer & Touch Drag Handlers
  const handlePointerDown = (clientX: number, clientY: number) => {
    setIsDragging(true);
    targetRotationRef.current = null;
    pointerPosRef.current = { x: clientX, y: clientY };
    velocityRef.current = { x: 0, y: 0 };
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!isDragging || !globeGroupRef.current) return;

    const deltaX = clientX - pointerPosRef.current.x;
    const deltaY = clientY - pointerPosRef.current.y;

    pointerPosRef.current = { x: clientX, y: clientY };

    // Apply rotation immediately
    globeGroupRef.current.rotation.y += deltaX * 0.0055;
    globeGroupRef.current.rotation.x += deltaY * 0.0055;

    // Save velocity for inertia fling
    velocityRef.current = {
      x: deltaY * 0.0035,
      y: deltaX * 0.0035,
    };
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`relative w-full rounded-2xl sm:rounded-3xl bg-[#090D16]/95 border border-cyan-500/25 shadow-[0_15px_50px_rgba(0,0,0,0.85),0_0_40px_rgba(0,242,254,0.12)] overflow-hidden transition-all duration-300 hover:border-cyan-400/50 flex flex-col ${className}`}
    >
      {/* Top Header & Cyber Telemetry Bar */}
      <div className="px-3.5 sm:px-5 py-2.5 sm:py-3 bg-[#0B0F19] border-b border-white/[0.08] flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse shadow-[0_0_10px_#10B981]" />
          <span className="font-mono text-xs sm:text-sm font-bold text-white tracking-wide flex items-center gap-1.5">
            <span>Global SLA Core Network</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-cyan-500/15 text-cyan-300 font-semibold border border-cyan-500/30">
              3D Live
            </span>
          </span>
        </div>

        <div className="flex items-center space-x-3 text-[10px] sm:text-xs font-mono text-slate-400">
          <div className="flex items-center space-x-1 text-emerald-400">
            <Radio className="w-3 h-3 animate-ping" />
            <span className="font-semibold">9 Nodes Online</span>
          </div>
          <span className="hidden xs:inline text-slate-600">•</span>
          <span className="hidden xs:inline text-cyan-400">Avg Latency &lt; 14ms</span>
        </div>
      </div>

      {/* Main 3D Canvas Area */}
      <div
        ref={mountRef}
        className="relative w-full h-[280px] sm:h-[320px] lg:h-[350px] cursor-grab active:cursor-grabbing select-none touch-none flex items-center justify-center overflow-hidden"
        onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
        onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={(e) => {
          if (e.touches.length === 1) {
            handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 1) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={handlePointerUp}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-auto"
        />

        {/* Ambient Radial Spotlight Glow */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.06)_0%,transparent_70%)]" />

        {/* Interactive Holographic HUD Overlay */}
        <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 pointer-events-none max-w-[210px] sm:max-w-[240px]">
          <div className="p-2 sm:p-2.5 rounded-xl bg-[#07090E]/85 backdrop-blur-md border border-cyan-500/30 text-left space-y-1 shadow-lg">
            <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-slate-400">
              <span className="text-[#00F2FE] font-bold uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5 text-[#00F2FE]" />
                {activeCity.isHQ ? 'Main Operations HQ' : 'Active Client Node'}
              </span>
              <span className="text-emerald-400 font-bold">{activeCity.ping}</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-white truncate">{activeCity.name}</p>
            <p className="text-[10px] text-slate-300 font-mono line-clamp-1">{activeCity.role}</p>
            <div className="pt-1 flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-white/10">
              <span>SLA Target: &lt; 2h</span>
              <span className="text-cyan-400">Encrypted TLS 1.3</span>
            </div>
          </div>
        </div>

        {/* Touch & Drag Hint Pill */}
        <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-10 pointer-events-none">
          <div className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-[9px] sm:text-[10px] font-mono text-slate-400 flex items-center space-x-1.5">
            <Compass className="w-3 h-3 text-[#00F2FE] animate-spin" />
            <span>Drag to rotate • Tap node to focus</span>
          </div>
        </div>
      </div>

      {/* Quick Region Selector & Auto-Spin Control Bar */}
      <div className="p-2.5 sm:p-3 bg-[#0B0F19]/90 border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-2">
        {/* City / Region Focus Pills — clean wrapping, zero clipped city names */}
        <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
          {GLOBAL_HUBS.map((city) => {
            const isSelected = activeCity.id === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => rotateToCity(city)}
                className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all shrink-0 cursor-pointer flex items-center space-x-1 ${
                  isSelected
                    ? 'bg-[#00F2FE] text-slate-950 font-bold shadow-[0_0_12px_rgba(0,242,254,0.4)]'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/[0.08]'
                }`}
              >
                {city.isHQ && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                <span>{city.isHQ ? '🇮🇳 India HQ' : city.name.split('/')[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Auto-Spin Toggle Button */}
        <button
          type="button"
          onClick={() => setAutoRotate((prev) => !prev)}
          className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono transition-all flex items-center space-x-1.5 cursor-pointer ml-auto sm:ml-0 ${
            autoRotate
              ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300'
              : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
          }`}
          title="Toggle Auto Rotation"
        >
          <RotateCw className={`w-3 h-3 ${autoRotate ? 'animate-spin' : ''}`} />
          <span>{autoRotate ? 'Spin: ON' : 'Spin: OFF'}</span>
        </button>
      </div>
    </div>
  );
};
