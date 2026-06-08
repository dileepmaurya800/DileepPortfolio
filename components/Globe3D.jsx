"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive 3D globe rendered with Three.js.
 *
 * - A dotted sphere (fibonacci point distribution) gives the elegant
 *   "particle globe" look in the brand navy palette.
 * - Glowing, pulsing markers sit at our three offices.
 * - Quadratic-bezier arcs connect the hubs with small dots travelling
 *   along them to suggest live trade flow.
 * - Auto-rotates, can be dragged to spin, and reacts subtly to the
 *   pointer. Honors prefers-reduced-motion and cleans everything up.
 */

const R = 1.6;

const CITIES = [
  { name: "Dubai", lat: 25.2048, lon: 55.2708 },
  { name: "Geneva", lat: 46.2044, lon: 6.1432 },
  { name: "Singapore", lat: 1.3521, lon: 103.8198 },
];

// connect every hub to the others
const ROUTES = [
  [0, 1],
  [1, 2],
  [2, 0],
];

const NAVY = 0x1b365d;
const MUTED = 0x2d628c;
const GLOW = 0x6f9bc4;

function latLonToVec3(lat, lon, radius = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function Globe3D() {
  const mountRef = useRef(null);
  const labelRefs = useRef([]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = mount.clientWidth;
    let height = mount.clientHeight;

    // ---- renderer / scene / camera ----
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // group we spin
    const globe = new THREE.Group();
    scene.add(globe);

    // ---- dotted sphere (fibonacci distribution) ----
    const DOTS = 2600;
    const positions = new Float32Array(DOTS * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOTS; i++) {
      const y = 1 - (i / (DOTS - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = golden * i;
      positions[i * 3] = Math.cos(theta) * radiusAtY * R;
      positions[i * 3 + 1] = y * R;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * R;
    }
    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dotMat = new THREE.PointsMaterial({
      color: MUTED,
      size: 0.022,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
    });
    const dots = new THREE.Points(dotGeo, dotMat);
    globe.add(dots);

    // ---- faint wire shell for depth ----
    const shellMat = new THREE.MeshBasicMaterial({
      color: NAVY,
      wireframe: true,
      transparent: true,
      opacity: 0.05,
    });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(R, 26, 26), shellMat);
    globe.add(shell);

    // ---- subtle atmosphere halo ----
    const haloMat = new THREE.MeshBasicMaterial({
      color: GLOW,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 32, 32), haloMat);
    globe.add(halo);

    // ---- city markers ----
    const markerGroup = new THREE.Group();
    globe.add(markerGroup);
    const markers = CITIES.map((c) => {
      const pos = latLonToVec3(c.lat, c.lon, R * 1.01);
      const m = new THREE.Group();
      m.position.copy(pos);

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 16, 16),
        new THREE.MeshBasicMaterial({ color: NAVY })
      );
      const ring = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 16),
        new THREE.MeshBasicMaterial({
          color: GLOW,
          transparent: true,
          opacity: 0.4,
        })
      );
      m.add(core, ring);
      markerGroup.add(m);
      return { group: m, ring, worldPos: new THREE.Vector3() };
    });

    // ---- trade-route arcs + travelling pulses ----
    const travellers = [];
    ROUTES.forEach(([a, b], idx) => {
      const start = latLonToVec3(CITIES[a].lat, CITIES[a].lon, R * 1.01);
      const end = latLonToVec3(CITIES[b].lat, CITIES[b].lon, R * 1.01);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(R * (1.3 + start.distanceTo(end) * 0.12));
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(60);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: NAVY,
        transparent: true,
        opacity: 0.22,
      });
      globe.add(new THREE.Line(lineGeo, lineMat));

      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.03, 12, 12),
        new THREE.MeshBasicMaterial({ color: GLOW })
      );
      globe.add(pulse);
      travellers.push({ curve, pulse, t: idx / ROUTES.length });
    });

    // ---- interaction: drag + pointer parallax ----
    let targetRotY = 0.4;
    let targetRotX = -0.15;
    let curRotY = targetRotY;
    let curRotX = targetRotX;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e) => {
      dragging = true;
      lastX = (e.touches ? e.touches[0].clientX : e.clientX);
      lastY = (e.touches ? e.touches[0].clientY : e.clientY);
    };
    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      if (dragging) {
        targetRotY += (cx - lastX) * 0.005;
        targetRotX += (cy - lastY) * 0.004;
        targetRotX = Math.max(-0.9, Math.min(0.9, targetRotX));
        lastX = cx;
        lastY = cy;
      } else {
        // subtle parallax from pointer position over the canvas
        const rect = renderer.domElement.getBoundingClientRect();
        const nx = ((cx - rect.left) / rect.width) * 2 - 1;
        const ny = ((cy - rect.top) / rect.height) * 2 - 1;
        camera.position.x = nx * 0.4;
        camera.position.y = -ny * 0.3;
        camera.lookAt(0, 0, 0);
      }
    };
    const onUp = () => {
      dragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener("mousedown", onDown);
    el.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchend", onUp);

    // ---- label projection ----
    const projected = new THREE.Vector3();
    const updateLabels = () => {
      markers.forEach((mk, i) => {
        mk.group.getWorldPosition(mk.worldPos);
        projected.copy(mk.worldPos).project(camera);
        const label = labelRefs.current[i];
        if (!label) return;
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        // hide labels on the far side of the globe
        const camDir = mk.worldPos.clone().sub(camera.position);
        const facing = camDir.dot(mk.worldPos) < 0;
        label.style.transform = `translate(-50%, -140%) translate(${x}px, ${y}px)`;
        label.style.opacity = facing ? "1" : "0.12";
      });
    };

    // ---- render loop ----
    const clock = new THREE.Clock();
    let raf;
    const tick = () => {
      const dt = clock.getDelta();
      if (!dragging && !reduceMotion) targetRotY += dt * 0.18;

      curRotY += (targetRotY - curRotY) * 0.06;
      curRotX += (targetRotX - curRotX) * 0.06;
      globe.rotation.y = curRotY;
      globe.rotation.x = curRotX;

      const tNow = clock.getElapsedTime();
      markers.forEach((mk, i) => {
        const s = 1 + Math.sin(tNow * 2 + i) * 0.25;
        mk.ring.scale.setScalar(s);
        mk.ring.material.opacity = 0.45 - (s - 1) * 0.5;
      });

      travellers.forEach((tr) => {
        tr.t += dt * 0.12;
        if (tr.t > 1) tr.t -= 1;
        tr.curve.getPoint(tr.t, tr.pulse.position);
        tr.pulse.position.applyEuler(globe.rotation);
      });

      updateLabels();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    // ---- resize ----
    const onResize = () => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    // ---- cleanup ----
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("mousedown", onDown);
      el.removeEventListener("touchstart", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchend", onUp);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((mat) => mat.dispose());
        }
      });
      renderer.dispose();
      if (el.parentNode) el.parentNode.removeChild(el);
    };
  }, []);

  return (
    <div className="globe3d">
      <div className="globe3d-canvas" ref={mountRef} />
      {CITIES.map((c, i) => (
        <span
          key={c.name}
          className="globe3d-label"
          ref={(el) => (labelRefs.current[i] = el)}
        >
          {c.name}
        </span>
      ))}
      <span className="globe3d-hint">Drag to rotate</span>
    </div>
  );
}
