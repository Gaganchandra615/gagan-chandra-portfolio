"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

function createGoldParticleTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255, 244, 196, 1)");
  gradient.addColorStop(0.25, "rgba(243, 215, 120, 0.85)");
  gradient.addColorStop(0.6, "rgba(212, 175, 55, 0.25)");
  gradient.addColorStop(1, "rgba(212, 175, 55, 0)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function GoldThreeBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 8;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle ambient + directional gold lighting
    const ambientLight = new THREE.AmbientLight(0xf3d778, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xd4af37, 2.2, 25);
    pointLight.position.set(4, 3, 5);
    scene.add(pointLight);

    // Centerpiece luxury wireframe sculpture
    const sculptureGroup = new THREE.Group();
    const isMobile = window.innerWidth < 768;
    sculptureGroup.position.set(isMobile ? 0 : 2.3, isMobile ? 0.35 : 0.1, -1.5);
    sculptureGroup.scale.setScalar(isMobile ? 0.72 : 1);

    const icoGeo = new THREE.IcosahedronGeometry(1.9, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    sculptureGroup.add(icoMesh);

    const ringGeo = new THREE.TorusGeometry(2.55, 0.012, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf3d778,
      transparent: true,
      opacity: 0.28,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 6;
    sculptureGroup.add(ringMesh);

    const innerRingGeo = new THREE.TorusGeometry(1.45, 0.01, 16, 96);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xb68d2c,
      transparent: true,
      opacity: 0.22,
    });
    const innerRingMesh = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRingMesh.rotation.x = -Math.PI / 3;
    sculptureGroup.add(innerRingMesh);

    scene.add(sculptureGroup);

    // Gold dust particle field
    const particleCount = isMobile ? 420 : 900;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
      speeds[i] = 0.2 + Math.random() * 0.6;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleTexture = createGoldParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.12 : 0.1,
      map: particleTexture ?? undefined,
      color: 0xf3d778,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    let scrollProgress = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      mouseX = (touch.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (touch.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const mobileNow = window.innerWidth < 768;
      sculptureGroup.position.x = mobileNow ? 0 : 2.3;
      sculptureGroup.position.y = mobileNow ? 0.35 : 0.1;
      sculptureGroup.scale.setScalar(mobileNow ? 0.72 : 1);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        sculptureGroup.rotation.y = elapsed * 0.12 + mouseX * 0.25;
        sculptureGroup.rotation.x =
          Math.sin(elapsed * 0.2) * 0.12 - mouseY * 0.18;
        ringMesh.rotation.z = elapsed * 0.08;
        innerRingMesh.rotation.z = -elapsed * 0.11;

        const posAttr = particleGeo.getAttribute(
          "position"
        ) as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let y = posAttr.getY(i) + speeds[i] * 0.0025;
          if (y > 7) y = -7;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;

        particles.rotation.y = elapsed * 0.018 + mouseX * 0.08;
        particles.rotation.x = -mouseY * 0.05;
      }

      // Subtle camera parallax with scroll
      camera.position.y = -scrollProgress * 1.4;
      camera.position.x += (mouseX * 0.35 - camera.position.x) * 0.04;
      camera.lookAt(0, camera.position.y * 0.4, -1.5);

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchstart", handleTouchMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      icoGeo.dispose();
      icoMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      particleTexture?.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
