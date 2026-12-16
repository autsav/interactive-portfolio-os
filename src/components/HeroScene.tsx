"use client";

import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/data/projects";
import { ProjectArt } from "@/components/ProjectArt";

/**
 * The hero's 3D scene: one glowing object per project, floating in a
 * particle field. Follows the pointer, and spreads apart / tilts as the
 * hero scrolls away. three.js is loaded only on the client, rendering
 * pauses when the hero is off screen, and a static mosaic is shown when
 * WebGL is unavailable. With reduced motion it renders one still frame.
 */
export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      mount.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0, 11);

      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(4, 6, 8);
      scene.add(key);

      const colors = PROJECTS.map((p) => new THREE.Color(p.accent));
      const [cLms, cVisa, cInf, cCite] = [
        colors[0] ?? new THREE.Color("#4f8cff"),
        colors[1] ?? new THREE.Color("#34c759"),
        colors[2] ?? new THREE.Color("#ff4d8d"),
        colors[3] ?? new THREE.Color("#ff9f0a"),
      ];

      const mat = (c: import("three").Color, glow = 0.55) =>
        new THREE.MeshPhysicalMaterial({
          color: c,
          emissive: c,
          emissiveIntensity: glow,
          roughness: 0.25,
          metalness: 0.1,
          clearcoat: 1,
          clearcoatRoughness: 0.15,
        });

      // Soft additive halo behind each object — the "glow".
      const haloTex = (() => {
        const cv = document.createElement("canvas");
        cv.width = cv.height = 128;
        const g = cv.getContext("2d")!;
        const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        grd.addColorStop(0, "rgba(255,255,255,0.9)");
        grd.addColorStop(0.35, "rgba(255,255,255,0.25)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 128, 128);
        const t = new THREE.CanvasTexture(cv);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();
      const halo = (c: import("three").Color, size: number) => {
        const s = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: haloTex, color: c, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }),
        );
        s.scale.setScalar(size);
        s.position.z = -1;
        return s;
      };

      const root = new THREE.Group();
      scene.add(root);

      // AI LMS — nested mastery rings
      const lms = new THREE.Group();
      [1.25, 0.9, 0.55].forEach((r, i) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 24, 96), mat(cLms, 0.5 + i * 0.15));
        ring.rotation.x = i * 0.35;
        ring.rotation.y = i * 0.25;
        lms.add(ring);
      });
      lms.add(halo(cLms, 6));
      lms.position.set(-1.9, 1.5, 0);

      // VisaTrack — a document card with a tick
      const visa = new THREE.Group();
      visa.add(new THREE.Mesh(new RoundedBoxGeometry(1.5, 2, 0.18, 4, 0.14), mat(cVisa, 0.35)));
      const tick = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3([new THREE.Vector3(-0.4, 0, 0.12), new THREE.Vector3(-0.1, -0.3, 0.12), new THREE.Vector3(0.45, 0.35, 0.12)]),
          32,
          0.07,
          12,
        ),
        new THREE.MeshBasicMaterial({ color: 0xffffff }),
      );
      visa.add(tick);
      visa.add(halo(cVisa, 5.5));
      visa.position.set(1.9, 1.4, -0.5);

      // AI Influencer Generator — the same persona, three times, orbiting
      const inf = new THREE.Group();
      const orbit = new THREE.Group();
      [0, 1, 2].forEach((i) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.42, 48, 48), mat(cInf, 0.35 + i * 0.2));
        const a = (i / 3) * Math.PI * 2;
        s.position.set(Math.cos(a) * 0.85, Math.sin(a) * 0.85, 0);
        orbit.add(s);
      });
      inf.add(orbit, halo(cInf, 5.5));
      inf.position.set(-1.7, -1.7, -0.3);

      // CiteSnap — a knot of references
      const cite = new THREE.Group();
      cite.add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.7, 0.2, 160, 24, 2, 3), mat(cCite, 0.45)));
      cite.add(halo(cCite, 5.5));
      cite.position.set(1.9, -1.6, 0.2);

      const items = [lms, visa, inf, cite];
      const home = items.map((g) => g.position.clone());
      root.add(...items);

      // Particle field
      const N = 700;
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 22;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 3;
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const stars = new THREE.Points(
        pg,
        new THREE.PointsMaterial({ color: 0x9fb4ff, size: 0.035, transparent: true, opacity: 0.6, depthWrite: false }),
      );
      scene.add(stars);

      // Size
      const resize = () => {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Keep the cluster in frame on narrow screens.
        camera.position.z = w / h < 1 ? 11 + (1 - w / h) * 8 : 11;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(mount);
      resize();

      // Pointer + scroll inputs (eased in the loop)
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
      let scroll = 0;
      let scrollTarget = 0;
      const onScroll = () => {
        scrollTarget = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      // Only render while visible
      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !reduced) start();
      });
      io.observe(mount);

      const clock = new THREE.Clock();
      let raf = 0;
      const frame = () => {
        const t = clock.getElapsedTime();
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        scroll += (scrollTarget - scroll) * 0.08;

        root.rotation.y = pointer.x * 0.35 + scroll * 0.6;
        root.rotation.x = pointer.y * 0.25 + scroll * 0.25;

        items.forEach((g, i) => {
          const spread = 1 + scroll * 0.55;
          g.position.x = home[i].x * spread;
          g.position.y = home[i].y * spread + Math.sin(t * 0.8 + i * 1.7) * 0.18;
          g.position.z = home[i].z + scroll * (i % 2 ? 1.2 : -1.2);
        });
        lms.children.forEach((r, i) => {
          if (r instanceof THREE.Mesh) {
            r.rotation.x = Math.sin(t * (0.4 + i * 0.15) + i) * 0.7;
            r.rotation.y = Math.cos(t * (0.3 + i * 0.1) + i * 2) * 0.7;
          }
        });
        visa.rotation.y = Math.sin(t * 0.6) * 0.5;
        visa.rotation.x = Math.cos(t * 0.5) * 0.15;
        orbit.rotation.z = t * 0.5;
        cite.rotation.x = t * 0.3;
        cite.rotation.y = t * 0.45;
        stars.rotation.y = t * 0.01 + pointer.x * 0.05;

        renderer.render(scene, camera);
        if (visible && !document.hidden && !reduced) raf = requestAnimationFrame(frame);
        else raf = 0;
      };
      function start() {
        if (!raf) raf = requestAnimationFrame(frame);
      }
      const onVis = () => !document.hidden && visible && !reduced && start();
      document.addEventListener("visibilitychange", onVis);

      if (reduced) frame();
      else start();
      mount.dataset.ready = "true";

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        document.removeEventListener("visibilitychange", onVis);
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          m.geometry?.dispose?.();
          const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
          mats.forEach((x) => x.dispose());
        });
        haloTex.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setFailed(true));

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  if (failed) {
    // No WebGL: the same four projects as a glowing 2D mosaic.
    return (
      <div aria-hidden="true" className="grid h-full grid-cols-2 place-content-center gap-4 p-6">
        {PROJECTS.map((p) => (
          <div
            key={p.slug}
            className="flex aspect-square items-center justify-center rounded-[28px]"
            style={{ background: p.tint, boxShadow: `0 0 80px -10px ${p.accent}99`, ["--art-tint" as string]: p.tint }}
          >
            <ProjectArt slug={p.slug} color={p.accent} size={96} />
          </div>
        ))}
      </div>
    );
  }

  return <div
      ref={mountRef}
      className="h-full w-full [mask-image:radial-gradient(closest-side,#000_70%,transparent)] [&>canvas]:h-full [&>canvas]:w-full"
    />;
}
