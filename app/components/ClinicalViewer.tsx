'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ScanLine, RotateCcw, MoveHorizontal } from 'lucide-react';
const planes = ['Axial', 'Coronal', 'Orbit'] as const;
export function ClinicalViewer() {
  const [plane, setPlane] = useState<(typeof planes)[number]>('Axial');
  const [frame, setFrame] = useState(17);
  const atlas = useRef<HTMLDivElement>(null);
  const [states, setStates] = useState<Record<string, 'ready' | 'failed'>>({});
  useEffect(() => {
    // The browser may have already fired load before hydration, especially on a return visit.
    let active = true;
    atlas.current?.querySelectorAll('img').forEach((img, index) => {
      function update(state: 'ready' | 'failed') {
        if (active) setStates((current) => ({ ...current, [planes[index]]: state }));
      }
      img.decode().then(
        () => update('ready'),
        () => update('failed'),
      );
    });
    return () => {
      active = false;
    };
  }, []);
  const drag = useRef({ x: 0, index: 0 });
  const orbit = plane === 'Orbit';
  const label = orbit ? frame * 10 + '°' : 'Slice ' + (frame + 1) + ' / 36';
  function change(next: number) {
    setFrame(orbit ? ((next % 36) + 36) % 36 : Math.max(0, Math.min(35, next)));
  }
  function reset(view = plane) {
    setPlane(view);
    setFrame(view === 'Orbit' ? 0 : 17);
  }
  return (
    <div className="viewer">
      <div className="viewer-title">
        <ScanLine size={18} />
        Brain MRI <small>T1 · Reference atlas</small>
        <button className="plain" aria-label="Reset view" onClick={() => reset()}>
          <RotateCcw size={16} />
        </button>
      </div>
      <div
        className="slice"
        tabIndex={0}
        role="slider"
        aria-label="Drag to explore MRI"
        aria-valuetext={label}
        aria-valuemin={0}
        aria-valuemax={35}
        aria-valuenow={frame}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, index: frame };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            change(
              drag.current.index +
                Math.round(((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * 45),
            );
        }}
        onKeyDown={(e) => {
          if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
            e.preventDefault();
            change(
              e.key === 'Home'
                ? 0
                : e.key === 'End'
                  ? 35
                  : frame + (['ArrowLeft', 'ArrowDown'].includes(e.key) ? -1 : 1),
            );
          }
        }}
      >
        <div className="atlas" ref={atlas} aria-hidden="true">
          {planes.map((v) => (
            <Image
              width={1392}
              height={1392}
              loading="eager"
              key={v}
              alt=""
              draggable={false}
              src={'/studio/' + v.toLowerCase() + '.webp'}
              style={{
                visibility: v === plane ? 'visible' : 'hidden',
                left: -100 * (frame % 6) + '%',
                top: -100 * Math.floor(frame / 6) + '%',
              }}
            />
          ))}
        </div>
        {states[plane] !== 'ready' && (
          <div className="atlas-status" role="status">
            {states[plane] === 'failed' ? 'Atlas unavailable' : 'Loading atlas…'}
          </div>
        )}
        <small>{label}</small>
        <span>
          <MoveHorizontal size={16} />
          Drag to {orbit ? 'rotate' : 'explore'}
        </span>
      </div>
      <div className="viewer-tabs">
        {planes.map((v) => (
          <button key={v} aria-pressed={v === plane} onClick={() => reset(v)}>
            {v}
          </button>
        ))}
        <input
          type="range"
          min="0"
          max="35"
          value={frame}
          aria-label="MRI frame"
          onChange={(e) => change(+e.target.value)}
        />
      </div>
      <div className="viewer-source">
        <a href="/studio/atlas-license.txt" target="_blank" rel="noreferrer">
          MNI ICBM152 atlas
        </a>{' '}
        · Educational illustration
      </div>
    </div>
  );
}
