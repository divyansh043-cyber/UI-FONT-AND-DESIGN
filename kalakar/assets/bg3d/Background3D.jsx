// React wrapper. Lazy-loads three.js after the page has painted, and always offers a pause button.
import { useEffect, useRef, useState } from 'react';

const KEY = 'bg-motion';
const saved = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; } };

/**
 * <Background3D scene="kolamLoop" colors={palette} focus={[0.22, 0]} volume={0.8} />
 * Parent needs `position: relative; isolation: isolate`. colors and options must be stable objects (module constant or useMemo).
 * onReady gets the handle, so the page can call handle.cue(value) or handle.renderAt(seconds). It gets null when the scene is gone.
 */
export default function Background3D({ scene, colors, focus, focusSmall, speed, seed, options, onReady, volume = 1, label = 'background motion' }) {
  const canvas = useRef(null);
  const handle = useRef(null);
  const [on, setOn] = useState(saved);
  const [ready, setReady] = useState(false);
  const wanted = useRef(on);
  wanted.current = on;
  const tell = useRef(onReady);
  tell.current = onReady;
  const spot = JSON.stringify([focus, focusSmall]);

  useEffect(() => {
    let gone = false;
    const start = async () => {
      const [{ mountBackground }, indian, global] = await Promise.all([
        import('./engine.js'), import('./scenes-indian.js'), import('./scenes-global.js'),
      ]);
      if (gone || !canvas.current) return;
      const [f, fs] = JSON.parse(spot);
      const make = indian[scene] ?? global[scene];
      if (!make) throw new Error(`Unknown background scene: ${scene}`);
      handle.current = mountBackground(canvas.current, make, {
        colors, autoplay: wanted.current, ...(speed && { speed }), ...(f && { focus: f }), ...(fs && { focusSmall: fs }), ...(seed && { seed }), ...(options && { options }),
      });
      setReady(handle.current.ok);
      tell.current?.(handle.current);
    };
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = idle(start);
    return () => { gone = true; cancel(id); handle.current?.destroy(); handle.current = null; tell.current?.(null); setReady(false); };
  }, [scene, colors, speed, spot, seed, options]);

  const toggle = () => {
    const next = !on;
    setOn(next);
    next ? handle.current?.play() : handle.current?.pause();
    try { localStorage.setItem(KEY, next ? 'on' : 'off'); } catch { /* private mode */ }
  };

  return (
    <>
      {/* key: a destroyed WebGL canvas cannot be reused, so a new scene or theme gets a new canvas */}
      <canvas key={`${scene}-${colors.bg}`} ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1, opacity: ready ? volume : 0, transition: 'opacity .6s' }} />
      {ready && (
        <button type="button" onClick={toggle} className="bg-motion-toggle">
          {on ? 'Pause' : 'Play'} {label}
        </button>
      )}
    </>
  );
}
