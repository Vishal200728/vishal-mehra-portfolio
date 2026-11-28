import React, { useEffect, useRef, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

const THEME_COLORS = {
  aurora: [0xec4899, 0x8b5cf6, 0x06b6d4, 0xf59e0b],
  prism: [0xfb7185, 0xf97316, 0xeab308, 0xd946ef],
  emerald: [0x10b981, 0x06b6d4, 0x6366f1, 0xa3e635],
};

function App() {
  const [theme, setTheme] = useState('aurora');
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [toast, setToast] = useState('');
  const bgCanvasRef = useRef(null);
  const motionRef = useRef(true);

  useEffect(() => { motionRef.current = motionEnabled; }, [motionEnabled]);
  useEffect(() => { document.body.setAttribute('data-theme', theme); }, [theme]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  useEffect(() => {
    const THREE = window.THREE;
    const canvas = bgCanvasRef.current;
    if (!THREE || !canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 22;

    const palette = (THEME_COLORS[theme] || THEME_COLORS.aurora).flatMap((c) => [new THREE.Color(c)]);
    const count = 800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
      const col = palette[i % palette.length];
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.85 })
    );
    scene.add(particles);

    const geos = [
      new THREE.IcosahedronGeometry(1.4, 0),
      new THREE.OctahedronGeometry(1.2, 0),
      new THREE.TorusGeometry(1.1, 0.32, 12, 24),
    ];
    const floaters = Array.from({ length: 8 }, (_, i) => {
      const mesh = new THREE.Mesh(
        geos[i % geos.length],
        new THREE.MeshBasicMaterial({ color: palette[i % palette.length], wireframe: true, transparent: true, opacity: 0.22 })
      );
      mesh.position.set((Math.random() - 0.5) * 34, (Math.random() - 0.5) * 24, -4 - Math.random() * 14);
      mesh.userData = { rx: (Math.random() - 0.5) * 0.01, ry: (Math.random() - 0.5) * 0.012, baseY: mesh.position.y, phase: Math.random() * Math.PI * 2 };
      scene.add(mesh);
      return mesh;
    });

    let mx = 0, my = 0;
    const onMove = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
    const onResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (motionRef.current) {
        particles.rotation.y = t * 0.035;
        particles.rotation.x = t * 0.015;
        floaters.forEach((m) => {
          m.rotation.x += m.userData.rx;
          m.rotation.y += m.userData.ry;
          m.position.y = m.userData.baseY + Math.sin(t * 0.8 + m.userData.phase) * 0.7;
        });
        camera.position.x += (mx * 1.8 - camera.position.x) * 0.04;
        camera.position.y += (-my * 1.4 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div className="relative min-h-screen text-slate-100">
      <canvas ref={bgCanvasRef} className="fixed inset-0 w-full h-full z-0 pointer-events-none" />
      <div className="aurora-orb aurora-orb-1" />
      <div className="aurora-orb aurora-orb-2" />
      <div className="aurora-orb aurora-orb-3" />

      <Navigation
        theme={theme}
        setTheme={(t) => { setTheme(t); showToast(`Theme: ${t.toUpperCase()}`); }}
        motionEnabled={motionEnabled}
        setMotionEnabled={() => { setMotionEnabled((p) => !p); showToast(motionEnabled ? '3D paused' : '3D resumed'); }}
      />

      <main className="relative z-10">
        <Hero theme={theme} motionEnabled={motionEnabled} />
        <About showToast={showToast} />
        <Skills />
        <Projects />
        <Contact showToast={showToast} />
      </main>

      <Footer />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl glass-card border border-cyan-400/40 text-sm font-semibold text-white shadow-2xl">
          ✓ {toast}
        </div>
      )}
    </div>
  );
}

export default App;