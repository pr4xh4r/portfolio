import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport 60fps Three.js 3D flight camera starfield & orbital ring tunnel.
 * Pairs seamlessly underneath ScrollBackdrop's crisp etched PNG layers without
 * WebGL mipmap softening of thin 1px engraving strokes.
 */
export const ThreeBackdrop: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      160
    );

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const getThemePalette = () => {
      const isDark = document.documentElement.classList.contains('dark');
      return {
        wire: isDark ? 0xdbe6f2 : 0x1e293b,
        wireFaint: isDark ? 0x64748b : 0x475569,
        accent: isDark ? 0x70e627 : 0x158024,
        particleOpacity: isDark ? 0.24 : 0.10,
        accentOpacity: isDark ? 0.28 : 0.12,
      };
    };

    let palette = getThemePalette();

    const cameraCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.2, 8.5),
      new THREE.Vector3(0.45, 0.4, -3.5),
      new THREE.Vector3(-0.4, 0.1, -15.5),
      new THREE.Vector3(0.35, -0.1, -27.5),
      new THREE.Vector3(-0.3, 0.4, -40.0),
      new THREE.Vector3(0, 1.4, -46.5),
    ]);

    const particleCount = 900;
    const starPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 40;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      starPositions[i * 3 + 2] = 6 - Math.random() * 76;
    }
    const starGeo = track(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = track(
      new THREE.PointsMaterial({
        color: palette.wire,
        size: 0.065,
        transparent: true,
        opacity: palette.particleOpacity,
        sizeAttenuation: true,
        depthWrite: false,
      })
    );
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const moteCount = 150;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 32;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      motePos[i * 3 + 2] = 4 - Math.random() * 70;
    }
    const moteGeo = track(new THREE.BufferGeometry());
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = track(
      new THREE.PointsMaterial({
        color: palette.accent,
        size: 0.085,
        transparent: true,
        opacity: palette.accentOpacity,
        sizeAttenuation: true,
        depthWrite: false,
      })
    );
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    const ringsGroup = new THREE.Group();
    const orbitWireMat = track(
      new THREE.LineBasicMaterial({ color: palette.wireFaint, transparent: true, opacity: 0.04 })
    );
    const orbitAccentMat = track(
      new THREE.LineBasicMaterial({ color: palette.accent, transparent: true, opacity: 0.06 })
    );

    const tunnelRings: THREE.LineSegments[] = [];
    const ringDepths = [-10, -24, -38, -50];
    ringDepths.forEach((zPos, i) => {
      const geo = track(new THREE.TorusGeometry(9.5 + (i % 2) * 2.2, 0.014, 4, 96));
      const wire = track(new THREE.WireframeGeometry(geo));
      const ring = new THREE.LineSegments(wire, i % 2 === 0 ? orbitAccentMat : orbitWireMat);
      ring.position.set(0, 0, zPos);
      ring.rotation.set(0.18 * (i % 2 === 0 ? 1 : -1), 0.12 * i, 0);
      ringsGroup.add(ring);
      tunnelRings.push(ring);
    });
    scene.add(ringsGroup);

    let targetScroll = 0;
    let smoothScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const updateTargetScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const themeObserver = new MutationObserver(() => {
      palette = getThemePalette();
      starMat.color.setHex(palette.wire);
      starMat.opacity = palette.particleOpacity;
      moteMat.color.setHex(palette.accent);
      moteMat.opacity = palette.accentOpacity;
      orbitWireMat.color.setHex(palette.wireFaint);
      orbitAccentMat.color.setHex(palette.accent);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    updateTargetScroll();
    smoothScroll = targetScroll;
    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const lookTarget = new THREE.Vector3();
    const startTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) * 0.001;

      smoothScroll += (targetScroll - smoothScroll) * 0.065;
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;

      const camPoint = cameraCurve.getPointAt(smoothScroll);
      const aheadPoint = cameraCurve.getPointAt(Math.min(1, smoothScroll + 0.06));
      camera.position.set(
        camPoint.x + smoothMouseX * 0.65,
        camPoint.y - smoothMouseY * 0.45,
        camPoint.z
      );
      lookTarget.set(
        aheadPoint.x + smoothMouseX * 0.25,
        aheadPoint.y - smoothMouseY * 0.18,
        aheadPoint.z - 8
      );
      camera.lookAt(lookTarget);

      stars.rotation.z = t * 0.008 + smoothScroll * 0.25;
      motes.rotation.z = -t * 0.012;
      tunnelRings.forEach((r, idx) => {
        r.rotation.z = t * (idx % 2 === 0 ? 0.04 : -0.03) + smoothScroll * 0.5;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('scroll', updateTargetScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    />
  );
};
