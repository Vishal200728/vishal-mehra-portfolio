import React, { useEffect, useRef, useState } from 'react';

const ROLES = ['Web Developer', 'React Specialist', 'Full Stack Dev', 'Problem Solver'];
const PALETTES = {
  aurora: { primary: 0xec4899, secondary: 0x8b5cf6, tertiary: 0x06b6d4, accent: 0xf59e0b },
  prism: { primary: 0xfb7185, secondary: 0xf97316, tertiary: 0xeab308, accent: 0xd946ef },
  emerald: { primary: 0x10b981, secondary: 0x06b6d4, tertiary: 0x6366f1, accent: 0xa3e635 },
};

export default function Hero({ theme, motionEnabled }) {
  const [typed, setTyped] = useState(ROLES[0]);
  const [istTime, setIstTime] = useState('');
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const pulseRef = useRef(() => {});

  useEffect(() => {
    let r = 0, c = 0, del = false, timer;
    const tick = () => {
      const word = ROLES[r];
      if (!del) {
        c++; setTyped(word.slice(0, c));
        if (c === word.length) { del = true; timer = setTimeout(tick, 1600); return; }
      } else {
        c--; setTyped(word.slice(0, c));
        if (c === 0) { del = false; r = (r + 1) % ROLES.length; }
      }
      timer = setTimeout(tick, del ? 45 : 85);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const update = () => setIstTime(new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const THREE = window.THREE;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!THREE || !wrap || !canvas) return;

    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);
    const group = new THREE.Group();
    scene.add(group);

    const pal = PALETTES[theme] || PALETTES.aurora;
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const l1 = new THREE.PointLight(pal.primary, 2.8, 25); l1.position.set(5, 4, 5); scene.add(l1);
    const l2 = new THREE.PointLight(pal.tertiary, 2.6, 25); l2.position.set(-5, -3, 5); scene.add(l2);
    const l3 = new THREE.PointLight(pal.accent, 1.8, 20); l3.position.set(0, 5, -4); scene.add(l3);

    const coreMesh = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.38, 0.42, 128, 24),
      new THREE.MeshStandardMaterial({ color: pal.secondary, emissive: 0x2e1065, metalness: 0.72, roughness: 0.18 })
    );
    group.add(coreMesh);

    const shellMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.35, 1),
      new THREE.MeshBasicMaterial({ color: pal.tertiary, wireframe: true, transparent: true, opacity: 0.28 })
    );
    group.add(shellMesh);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.025, 12, 90),
      new THREE.MeshBasicMaterial({ color: pal.primary, transparent: true, opacity: 0.5 })
    );
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    const sphereColors = [0xf97316, 0x38bdf8, 0x22d3ee, 0xfacc15, 0x34d399, 0xe879f9];
    const orbiters = sphereColors.flatMap((col, idx) => {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 20, 20),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45 })
      );
      s.userData = { angle: (idx / sphereColors.length) * Math.PI * 2, radius: 2.75, tilt: (idx % 2 === 0 ? 1 : -1) * 0.75 };
      group.add(s);
      return [s];
    });

    const resize = () => {
      const w = wrap.clientWidth || 360, h = wrap.clientHeight || 360;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
    };
    resize();
    window.addEventListener('resize', resize);

    let dragging = false, prevX = 0, prevY = 0, velX = 0, velY = 0, pulseScale = 0;
    pulseRef.current = () => { pulseScale = 0.28; velY += 0.14; };

    const onDown = (e) => {
      const { target } = e;
      if (target && target.closest('button')) return;
      dragging = true; prevX = e.clientX; prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!dragging) return;
      velY = (e.clientX - prevX) * 0.008; velX = (e.clientY - prevY) * 0.008;
      prevX = e.clientX; prevY = e.clientY;
      group.rotation.y += velY; group.rotation.x += velX;
    };
    const onUp = () => { dragging = false; };

    wrap.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (motionEnabled) {
        if (!dragging) { group.rotation.y += 0.007 + velY; group.rotation.x += 0.003 + velX; velX *= 0.94; velY *= 0.94; }
        shellMesh.rotation.y = -t * 0.25;
        orbiters.forEach((s) => {
          const a = s.userData.angle + t * 0.9;
          s.position.set(Math.cos(a) * s.userData.radius, Math.sin(a * 2) * s.userData.tilt, Math.sin(a) * s.userData.radius);
        });
        if (pulseScale > 0.001) pulseScale *= 0.9;
        const sc = 1 + pulseScale + Math.sin(t * 2) * 0.025;
        coreMesh.scale.set(sc, sc, sc);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      wrap.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.dispose();
    };
  }, [theme, motionEnabled]);

  return (
    <section id="home" className="min-h-screen pt-28 pb-16 px-4 sm:px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Available for Work • India
            </span>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-fuchsia-500/15 text-fuchsia-200 border border-fuchsia-400/30">3+ Years Exp</span>
            <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-200 border border-cyan-400/30">20+ Projects</span>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Hello, I'm</p>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-tight">
              <span className="text-white">Vishal </span>
              <span className="gradient-text">Mehra</span>
            </h1>
            <div className="text-xl sm:text-3xl font-bold text-slate-200 min-h-[2.25rem]">
              <span className="text-slate-400">I'm a </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-amber-300">{typed}</span>
              <span className="typing-cursor" />
            </div>
          </div>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Full Stack Web Developer passionate about building dynamic web applications using{' '}
            <span className="text-cyan-300 font-semibold">React</span>,{' '}
            <span className="text-emerald-300 font-semibold">Node.js</span>, and{' '}
            <span className="text-fuchsia-300 font-semibold">Express</span>. Experienced in creating scalable solutions from e-commerce platforms to educational dashboards.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a href="#contact" className="px-6 py-3.5 rounded-2xl font-bold text-white btn-3d text-sm sm:text-base">Get In Touch →</a>
            <a href="#projects" className="px-6 py-3.5 rounded-2xl font-bold text-white glass-card hover:bg-white/15 text-sm sm:text-base transition">Explore Projects</a>
            <a href="/cv.pdf" download="Vishal_Mehra_CV.pdf" className="px-5 py-3.5 rounded-2xl font-bold text-cyan-200 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-sm sm:text-base transition">Download CV</a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a href="https://github.com/Vishal200728" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl glass-card text-xs font-bold hover:border-fuchsia-400/60 transition">GitHub</a>
            <a href="https://www.linkedin.com/in/vishal-mehra-a70407381" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl glass-card text-xs font-bold hover:border-cyan-400/60 transition">LinkedIn</a>
            <a href="https://x.com/GodEdit173142" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl glass-card text-xs font-bold hover:border-sky-400/60 transition">X / Twitter</a>
            <a href="https://wa.me/918219376871" target="_blank" rel="noopener noreferrer" className="px-3.5 py-2 rounded-xl glass-card text-xs font-bold text-emerald-300 hover:border-emerald-400/60 transition">WhatsApp</a>
            {istTime && <span className="glass-card px-3.5 py-2 rounded-xl text-xs font-semibold text-amber-200">India (IST): {istTime}</span>}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl glass-card p-3 sm:p-4 border border-white/20 shadow-2xl">
            <div ref={wrapRef} className="relative h-[340px] sm:h-[410px] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-950/70 via-fuchsia-950/40 to-cyan-950/60 cursor-grab active:cursor-grabbing">
              <canvas ref={canvasRef} onClick={() => pulseRef.current()} className="w-full h-full block" />
              <div className="pointer-events-none absolute top-3 left-3 glass-card px-3 py-1.5 rounded-xl text-xs font-bold text-white">Interactive 3D Core</div>
              <div className="pointer-events-none absolute top-3 right-3 glass-card px-3 py-1.5 rounded-xl text-xs font-semibold text-cyan-200">MERN Stack</div>
              <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                <span className="pointer-events-none glass-card px-3 py-1.5 rounded-xl text-[11px] text-slate-200">Drag to rotate • Click to pulse</span>
                <button type="button" onClick={() => pulseRef.current()} className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-lg">Pulse 3D</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}