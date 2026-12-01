import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, Zap } from 'lucide-react';

/*
 * Signal Lab: a Fourier-series synthesiser with a speedster sprinting along the waveform.
 * The runner stays at a fixed x while the wave streams backwards beneath him; the part of
 * the wave he has already crossed glows as a speed trail, with lightning and afterimages.
 * Everything is drawn procedurally on a canvas (no image assets).
 */

const RED = '#d7192a';
const RED_DARK = '#8f0d18';
const GOLD = '#ffcc33';

/** Wave height at x. `k` scales amplitudes to the canvas so tall settings never leave the frame. */
const waveY = (x, t, waves, width, centerY, k = 1) => {
  let y = centerY;
  for (const w of waves) y += Math.sin((x * w.freq * Math.PI * 2) / width + t) * w.amp * k;
  return y;
};

/**
 * The surface the runner touches: the highest point of the wave within half a stride.
 * On a jagged, high-frequency wave he skims from crest to crest instead of dropping into every valley.
 */
const crestGround = (wave, reach) => (x) => {
  let top = Infinity;
  for (let dx = -reach; dx <= reach; dx += 3) top = Math.min(top, wave(x + dx));
  return top;
};

/** Joint positions of a running figure for run-cycle phase `p`. Angles are measured from straight down, + is forward. */
function pose(p, s) {
  const thigh = 0.3 * s, shin = 0.3 * s, torso = 0.38 * s, upper = 0.21 * s, fore = 0.2 * s;
  const leg = (ph) => {
    const a = 0.95 * Math.sin(ph);
    const bend = 0.25 + 1.25 * Math.max(0, Math.sin(ph - Math.PI / 2)) ** 1.4; // back-swing knee tuck
    return { knee: a, foot: a - bend };
  };
  const arm = (ph) => {
    const a = -0.95 * Math.sin(ph);
    return { elbow: a, hand: a + 1.35 };
  };
  return { thigh, shin, torso, upper, fore, near: leg(p), far: leg(p + Math.PI), armNear: arm(p), armFar: arm(p + Math.PI) };
}

const step = (from, angle, len) => ({ x: from.x + Math.sin(angle) * len, y: from.y + Math.cos(angle) * len });

/** `ground(x)` returns the wave height at x, so each foot is checked against the wave right under it. */
function drawRunner(ctx, x, ground, p, s, { alpha = 1, ghost = false, smooth = null } = {}) {
  const P = pose(p, s);
  const slope = (ground(x + 2) - ground(x - 2)) / 4;
  const lean = 0.42 + slope * 0.25; // lean into the sprint, a bit more when running downhill

  // Lift the hip just enough that neither foot sinks below the wave beneath it.
  const hip0 = { x: 0, y: 0 };
  const footOf = (leg) => step(step(hip0, leg.knee, P.thigh), leg.foot, P.shin);
  const hipYFor = (f) => ground(x + f.x) - f.y;
  let hipY = Math.min(hipYFor(footOf(P.near)), hipYFor(footOf(P.far))) - s * 0.02;
  if (smooth) {
    // Ease towards the target height so fast waves don't make him jitter; rise quickly, fall a bit slower.
    smooth.y = smooth.y == null ? hipY : smooth.y + (hipY - smooth.y) * (hipY < smooth.y ? 0.55 : 0.3);
    hipY = smooth.y;
  }
  const hip = { x, y: hipY };

  const shoulder = { x: hip.x + Math.sin(lean) * P.torso, y: hip.y - Math.cos(lean) * P.torso };
  const head = { x: shoulder.x + Math.sin(lean) * s * 0.17, y: shoulder.y - Math.cos(lean) * s * 0.17 };

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (!ghost) {
    ctx.shadowColor = 'rgba(255, 190, 40, 0.75)';
    ctx.shadowBlur = s * 0.22;
  }
  const limb = (from, a1, l1, a2, l2, color, width) => {
    const mid = step(from, a1, l1);
    const end = step(mid, a2, l2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(mid.x, mid.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    return end;
  };
  const w = s * 0.095;
  const body = ghost ? GOLD : RED;
  const back = ghost ? GOLD : RED_DARK;

  // far side first
  limb(shoulder, P.armFar.elbow, P.upper, P.armFar.hand, P.fore, back, w * 0.85);
  limb(hip, P.far.knee, P.thigh, P.far.foot, P.shin, back, w);

  // torso
  ctx.strokeStyle = body;
  ctx.lineWidth = w * 1.55;
  ctx.beginPath();
  ctx.moveTo(hip.x, hip.y);
  ctx.lineTo(shoulder.x, shoulder.y);
  ctx.stroke();

  // near side
  const footNear = limb(hip, P.near.knee, P.thigh, P.near.foot, P.shin, body, w);
  limb(shoulder, P.armNear.elbow, P.upper, P.armNear.hand, P.fore, body, w * 0.85);

  // head: red cowl with a gold visor streak
  const r = s * 0.1;
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(head.x, head.y, r, 0, Math.PI * 2);
  ctx.fill();
  if (!ghost) {
    ctx.shadowBlur = 0;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = r * 0.35;
    ctx.beginPath();
    ctx.moveTo(head.x - r * 0.1, head.y - r * 0.15);
    ctx.lineTo(head.x + r * 0.85, head.y - r * 0.05);
    ctx.stroke();
    // gold boot accents
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(footNear.x, footNear.y, w * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  return { hip, shoulder, head };
}

/** A jagged lightning bolt from (x, y) towards the left. */
function makeBolt(x, y, length, s) {
  const pts = [{ x, y }];
  let cx = x, cy = y;
  const segments = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < segments; i++) {
    cx -= length / segments;
    cy += (Math.random() - 0.5) * s * 0.35;
    pts.push({ x: cx, y: cy });
  }
  return { pts, life: 1 };
}

const Playground = () => {
  const canvasRef = useRef(null);
  const [waves, setWaves] = useState([
    { freq: 2, amp: 40 },
    { freq: 5, amp: 14 },
  ]);
  const [isPlaying, setIsPlaying] = useState(
    () => !(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
  );
  const [kmh, setKmh] = useState(0);

  // The animation loop reads these refs, so slider changes never restart it.
  const wavesRef = useRef(waves);
  const playingRef = useRef(isPlaying);
  wavesRef.current = waves;
  playingRef.current = isPlaying;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;
    let t = 0;
    let phase = 0;
    let tick = 0;
    let bolts = [];
    let streaks = [];
    const runnerSmooth = { y: null };
    const ghostSmooth = { 1: { y: null }, 2: { y: null }, 3: { y: null } };

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = canvas.getBoundingClientRect();
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const dark = document.documentElement.classList.contains('dark');
      const ws = wavesRef.current;
      const playing = playingRef.current;
      const centerY = height * 0.64;
      const s = Math.max(40, Math.min(92, height * 0.3)); // runner size
      const rx = width * 0.66; // runner x
      // Scale amplitudes to the canvas, leaving headroom above the highest crest for the runner.
      const totalAmp = Math.max(1, ws.reduce((sum, w) => sum + w.amp, 0));
      const k = Math.min(height / 400, (centerY - s * 1.3 - 8) / totalAmp);
      const wave = (x) => waveY(x, t, ws, width, centerY, k);
      const ground = crestGround(wave, s * 0.3);

      // Speed: higher frequencies and amplitudes push him faster.
      const energy = ws.reduce((sum, w) => sum + w.freq * (0.4 + w.amp / 100), 0);
      const speed = 0.03 + energy * 0.006;
      if (playing) {
        t += speed;
        phase += 0.16 + speed * 2.2;
        tick++;
      }

      // grid baseline
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // speed streaks rushing backwards
      if (playing && tick % 2 === 0) {
        streaks.push({ x: rx + s * 0.2, y: centerY - s * 1.4 + Math.random() * s * 1.6, len: s * (0.6 + Math.random() * 1.4), v: 8 + Math.random() * 10 });
      }
      streaks = streaks.filter((k) => k.x + k.len > 0);
      ctx.lineWidth = 1.5;
      for (const k of streaks) {
        if (playing) k.x -= k.v;
        const a = Math.max(0, Math.min(0.5, (k.x / rx) * 0.5));
        ctx.strokeStyle = dark ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 0.6})`;
        ctx.beginPath();
        ctx.moveTo(k.x, k.y);
        ctx.lineTo(k.x + k.len, k.y);
        ctx.stroke();
      }

      // wave ahead of the runner: quiet
      ctx.strokeStyle = dark ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = rx; x <= width; x++) {
        const y = wave(x);
        if (x === rx) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // wave behind the runner: the speed trail
      const trail = ctx.createLinearGradient(0, 0, rx, 0);
      trail.addColorStop(0, 'rgba(215,25,42,0)');
      trail.addColorStop(0.55, 'rgba(215,25,42,0.85)');
      trail.addColorStop(1, GOLD);
      ctx.save();
      ctx.shadowColor = 'rgba(255,170,30,0.9)';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = trail;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x <= rx; x++) {
        const y = wave(x);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // lightning crackling off his back
      if (playing && tick % 4 === 0) {
        const y0 = ground(rx) - s * (0.45 + Math.random() * 0.5);
        bolts.push(makeBolt(rx - s * 0.15, y0, s * (1.2 + Math.random() * 1.6), s));
      }
      bolts = bolts.filter((b) => b.life > 0);
      ctx.save();
      ctx.shadowColor = GOLD;
      ctx.shadowBlur = 10;
      for (const b of bolts) {
        ctx.strokeStyle = `rgba(255,214,90,${b.life})`;
        ctx.lineWidth = 2 * b.life + 0.5;
        ctx.beginPath();
        b.pts.forEach((pt, i) => (i ? ctx.lineTo(pt.x, pt.y) : ctx.moveTo(pt.x, pt.y)));
        ctx.stroke();
        if (playing) b.life -= 0.09;
      }
      ctx.restore();

      // afterimages trailing behind
      for (let k = 3; k >= 1; k--) {
        drawRunner(ctx, rx - k * s * 0.42, ground, phase - k * 0.55, s, { alpha: 0.28 / k, ghost: true, smooth: ghostSmooth[k] });
      }

      // the runner
      const gy = ground(rx);
      drawRunner(ctx, rx, ground, phase, s, { smooth: runnerSmooth });

      // dust/sparks kicked up at his feet
      if (playing) {
        ctx.fillStyle = GOLD;
        for (let i = 0; i < 3; i++) {
          ctx.globalAlpha = Math.random() * 0.8;
          ctx.fillRect(rx - Math.random() * s * 0.9, gy - Math.random() * s * 0.15, 2, 2);
        }
        ctx.globalAlpha = 1;
      }

      if (tick % 15 === 0) setKmh(Math.round(speed * 9000));
      frame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(frame);
  }, []);

  const updateWave = (index, field, value) => {
    setWaves((prev) => prev.map((w, i) => (i === index ? { ...w, [field]: Number(value) } : w)));
  };

  return (
    <section id="lab" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="heading-giant mb-8">
          <span className="heading-white-part">Signal</span> <span className="heading-gray-part">Lab</span>
        </h2>
        <p className="text-xl md:text-2xl text-muted-light dark:text-gray-400 mb-12 max-w-2xl font-light">
          A Fourier synthesiser with a speedster riding the waveform. Crank up the frequency and watch him outrun it.
        </p>

        <div className="border-box rounded-3xl overflow-hidden bg-white/5 dark:bg-black/50 p-4 sm:p-6 md:p-10">
          {/* Canvas */}
          <div className="w-full h-64 md:h-96 border-box bg-white dark:bg-[#070707] rounded-xl overflow-hidden mb-8 relative shadow-inner">
            <canvas ref={canvasRef} className="w-full h-full" aria-label="Animated speedster running along a sine wave" role="img" />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 rounded-lg bg-black/70 text-[#ffcc33] px-3 py-1.5 font-mono text-xs backdrop-blur">
              <Zap size={13} className="fill-current" /> {kmh.toLocaleString()} km/h
            </div>
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center gap-1.5 px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity"
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />} {isPlaying ? 'Pause' : 'Run'}
            </button>
          </div>

          {/* Live equation */}
          <div className="mb-8 p-5 sm:p-6 bg-black/5 dark:bg-white/5 border border-box rounded-xl">
            <div className="flex justify-between items-start flex-col md:flex-row gap-4">
              <div className="min-w-0">
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-muted-light dark:text-gray-500 mb-4">Interference equation</h3>
                <div className="font-mono text-lg md:text-xl break-all">
                  y(t) = {waves.map((w) => `${w.amp}·sin(${w.freq}ωt)`).join(' + ')}
                </div>
              </div>
              <p className="md:max-w-xs md:text-right text-sm text-muted-light dark:text-gray-500 italic leading-relaxed">
                Any signal, however chaotic, is a sum of pure frequencies. Some of them are just faster than others.
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="grid md:grid-cols-2 gap-8">
            {waves.map((wave, idx) => (
              <div key={idx} className="space-y-6">
                <div className="flex justify-between items-center border-b border-box pb-2">
                  <h3 className="text-sm uppercase font-bold tracking-widest">Wave {idx + 1}</h3>
                </div>
                <label className="block">
                  <div className="flex justify-between text-xs font-mono text-muted-light dark:text-gray-500 mb-2">
                    <span>Frequency</span>
                    <span>{wave.freq} Hz (rel)</span>
                  </div>
                  <input type="range" min="1" max="20" step="1" value={wave.freq}
                         onChange={(e) => updateWave(idx, 'freq', e.target.value)}
                         className="w-full accent-[#d7192a]" />
                </label>
                <label className="block">
                  <div className="flex justify-between text-xs font-mono text-muted-light dark:text-gray-500 mb-2">
                    <span>Amplitude</span>
                    <span>{wave.amp}</span>
                  </div>
                  <input type="range" min="0" max="100" step="1" value={wave.amp}
                         onChange={(e) => updateWave(idx, 'amp', e.target.value)}
                         className="w-full accent-[#d7192a]" />
                </label>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Playground;
