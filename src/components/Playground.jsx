import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Playground = () => {
  const canvasRef = useRef(null);
  
  // Wave state parameters (frequency, amplitude)
  const [waves, setWaves] = useState([
    { freq: 1, amp: 50 },
    { freq: 3, amp: 30 },
  ]);

  const [isPlaying, setIsPlaying] = useState(true);

  // Animation draw loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const render = () => {
      // Setup canvas scaling for sharp retina display
      const { width, height } = canvas.getBoundingClientRect();
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      
      const centerY = height / 2;
      ctx.clearRect(0, 0, width, height);

      // Draw grid lines
      ctx.strokeStyle = document.documentElement.classList.contains('dark') ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // Begin drawing the complex summed wave
      ctx.beginPath();
      ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#ffffff' : '#000000';
      ctx.lineWidth = 3;
      
      for (let x = 0; x < width; x++) {
        let y = centerY;
        // Sum the waves at point X
        for (let wave of waves) {
          // Normalizing angular frequency relative to canvas width
          const omega = wave.freq * Math.PI * 2 / width;
          y += Math.sin(x * omega + time) * wave.amp;
        }

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      if (isPlaying) {
        time -= 0.05; // Move wave forward
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [waves, isPlaying]);

  const updateWave = (index, field, value) => {
    const newWaves = [...waves];
    newWaves[index][field] = Number(value);
    setWaves(newWaves);
  };

  return (
    <section id="playground" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="heading-giant">
          <span className="heading-white-part">Audio</span> <span className="heading-gray-part">Playground</span>
        </h2>
        <p className="text-xl md:text-2xl text-muted-light dark:text-muted-dark mb-12 max-w-2xl font-light">
          An interactive Fourier Transform synthesizer. Manipulate component sine waves to form complex waveforms.
        </p>

        <div className="border-box rounded-3xl overflow-hidden bg-white/5 dark:bg-black/50 p-6 md:p-10">
          
          {/* Canvas Screen */}
          <div className="w-full h-48 md:h-80 border-box bg-white dark:bg-[#0a0a0a] rounded-xl overflow-hidden mb-8 relative shadow-inner">
            <canvas ref={canvasRef} className="w-full h-full" />
            <div className="absolute top-4 right-4 flex space-x-2">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-opacity"
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>

          {/* Live Equation Display */}
          <div className="mb-8 p-6 bg-black/5 dark:bg-white/5 border border-box rounded-xl">
            <div className="flex justify-between items-start flex-col md:flex-row gap-4">
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-muted-light dark:text-muted-dark mb-4">Interference Equation Visualization</h3>
                <div className="font-mono text-lg md:text-xl text-fg-light dark:text-fg-dark break-all">
                  y(t) = {waves.map((w, i) => `${w.amp}sin(${w.freq}ωt)`).join(' + ')}
                </div>
              </div>
              <div className="md:max-w-xs text-right">
                 <p className="text-sm text-muted-light dark:text-muted-dark italic font-serif leading-relaxed">
                   "A mathematical transform allows us to decompose complex, chaotic signals into the beautiful, pure frequencies of the universe."
                 </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="grid md:grid-cols-2 gap-8">
            {waves.map((wave, idx) => (
              <div key={idx} className="space-y-6">
                <div className="flex justify-between items-center border-b border-box pb-2">
                  <h3 className="text-sm uppercase font-bold tracking-widest text-fg-light dark:text-fg-dark">Wave {idx + 1}</h3>
                </div>
                
                <div>
                  <div className="flex justify-between text-xs font-mono text-muted-light dark:text-muted-dark mb-2">
                    <span>Frequency</span>
                    <span>{wave.freq} Hz (Rel)</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" max="20" step="1"
                    value={wave.freq}
                    onChange={(e) => updateWave(idx, 'freq', e.target.value)}
                    className="w-full accent-black dark:accent-white" 
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono text-muted-light dark:text-muted-dark mb-2">
                    <span>Amplitude</span>
                    <span>{wave.amp}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" max="100" step="1"
                    value={wave.amp}
                    onChange={(e) => updateWave(idx, 'amp', e.target.value)}
                    className="w-full accent-black dark:accent-white" 
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Playground;
