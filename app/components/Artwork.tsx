import { useId } from 'react';
import {
  Check,
  ListChecks,
  CheckCheck,
  Database,
  FileText,
  HeartPulse,
  Layers,
  ScanLine,
  Server,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react';

const themes = {
  triage: ['#101632', '#363886', '#74e8ff', '#c18eff'],
  sign: ['#1c1338', '#643781', '#fface7', '#68dbff'],
  network: ['#061832', '#164978', '#43edee', '#728cff'],
  tracking: ['#191834', '#4c43a0', '#69e5ff', '#fb95cd'],
  pulse: ['#25132e', '#7d265e', '#ff7ba4', '#cf9aff'],
  monitoring: ['#0c1a3f', '#274c8e', '#6dfff2', '#8b8aff'],
  explain: ['#141235', '#303380', '#81d8ff', '#ec8bfb'],
  trust: ['#161433', '#40367a', '#ab99ff', '#ff9ed9'],
  oversight: ['#022438', '#075266', '#44e9eb', '#7da9ff'],
  drift: ['#171233', '#5e2a76', '#fb94dc', '#88baff'],
  dicom: ['#0e1b3a', '#264682', '#69e9ff', '#8794ff'],
  compare: ['#14142d', '#3a3c7a', '#6ae7ff', '#d297ff'],
  research: ['#181332', '#4a327f', '#88d8ff', '#f799d5'],
  connection: ['#0a213d', '#364081', '#87dcff', '#d894ff'],
} as const;
export type Motif = keyof typeof themes;

function Frame({
  x = 0,
  y = 0,
  size,
  frame,
  plane = 'axial',
}: {
  x?: number;
  y?: number;
  size: number;
  frame: number;
  plane?: string;
}) {
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox={`${frame % 6} ${Math.floor(frame / 6)} 1 1`}
      overflow="hidden"
      style={{ mixBlendMode: 'screen' }}
    >
      <image href={'/studio/' + plane + '.webp'} width="6" height="6" />
    </svg>
  );
}

function Signal({
  motif,
  paint,
  heat,
  a,
  b,
}: {
  motif: Motif;
  paint: string;
  heat: string;
  a: string;
  b: string;
}) {
  const lines = Array.from({ length: 34 }, (_, i) => i);
  const disc = (x: number, y: number, r: number, Icon: typeof Check) => (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r + 7} stroke={a} strokeOpacity=".35" fill="none" />
      <circle r={r} fill="#191a42" stroke={paint} />
      <circle r={r} fill={paint} opacity=".32" />
      <Icon x={-0.52 * r} y={-0.52 * r} width={1.04 * r} height={1.04 * r} color="white" />
    </g>
  );
  switch (motif) {
    case 'compare':
    case 'sign':
    case 'explain': {
      const single = motif !== 'compare';
      return (
        <>
          {single ? (
            <>
              <circle
                cx="300"
                cy="176"
                r="151"
                stroke={a}
                fill="none"
                opacity=".4"
                strokeDasharray="1 6"
              />
              <path d="M90 176h80m260 0h80M300 17v30m0 256v30" stroke={a} opacity=".5" />
              <Frame
                x={154}
                y={28}
                size={292}
                frame={motif === 'sign' ? 6 : 14}
                plane={motif === 'sign' ? 'orbit' : 'axial'}
              />
              {motif === 'sign' ? (
                disc(450, 264, 42, CheckCheck)
              ) : (
                <>
                  <ellipse
                    cx="343"
                    cy="131"
                    rx="54"
                    ry="65"
                    transform="rotate(-32 343 131)"
                    fill={heat}
                  />
                  <circle cx="343" cy="131" r="41" fill="none" stroke="#fff" strokeDasharray="6 5" />
                  <path d="M376 106l46-43h75" fill="none" stroke="#fff" />
                  <circle cx="497" cy="63" r="4" fill={a} />
                </>
              )}
            </>
          ) : (
            <>
              <Frame x={40} y={54} size={240} frame={16} />
              <Frame x={320} y={54} size={240} frame={16} />
              <path d="M300 40v270" stroke={a} opacity=".48" strokeDasharray="3 6" />
              <ellipse cx="192" cy="146" rx="46" ry="52" fill={heat} />
              {[0, 1, 2, 3, 4].map((i) => (
                <circle
                  key={i}
                  cx="469"
                  cy="145"
                  r={7 + i * 8}
                  fill="none"
                  stroke="#6243b3"
                  opacity={1 - i * 0.13}
                />
              ))}
            </>
          )}
        </>
      );
    }
    case 'triage':
      return (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${42 + i * 176} ${82 - i * 10}) skewY(-5) scale(.89)`}>
              <rect width="183" height="237" rx="18" fill="#0d1634" stroke={paint} />
              <rect width="183" height="237" rx="18" fill={paint} opacity=".09" />
              <Frame x={6} y={26} size={170} frame={[9, 17, 22][i]} />
              <path d="M22 210h82" stroke={a} strokeOpacity=".64" style={{ strokeWidth: 4 }} />
              <circle cx="153" cy="210" r="6" fill={b} />
            </g>
          ))}
          {disc(526, 268, 31, ListChecks)}
        </>
      );
    case 'network':
    case 'connection':
      return (
        <>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse
              key={i}
              cx="300"
              cy="175"
              rx={222 - i * 9}
              ry={55 + i * 13}
              fill="none"
              stroke={paint}
              opacity=".36"
              transform={`rotate(${i * 7 - 20} 300 175)`}
            />
          ))}
          {Array.from({ length: 14 }, (_, i) => {
            const x = Math.round(300 + Math.sin((i * Math.PI) / 7) * 207),
              y = Math.round(175 + Math.cos((i * Math.PI) / 7) * 121);
            return (
              <g key={i}>
                <path d={`M300 175L${x} ${y}`} stroke={a} opacity=".32" />
                <circle cx={x} cy={y} r="11" fill={a} opacity=".2" />
                <circle cx={x} cy={y} r="4.8" fill={i % 3 === 0 ? b : a} />
              </g>
            );
          })}
          {disc(300, 175, 63, motif === 'connection' ? ScanLine : Server)}
        </>
      );
    case 'drift':
    case 'monitoring':
    case 'pulse':
    case 'tracking':
      return (
        <>
          {lines.map((i) => (
            <path
              key={i}
              d={
                motif === 'drift'
                  ? `M25 ${208 + i}C171 ${215 - i * 2} 151 ${38 + i * 6} 244 ${93 + i * 2} S367 ${439 - i * 4} 451 ${164 + i * 2} Q495 ${30 + i * 3} 575 ${95 + i}`
                  : motif === 'pulse'
                    ? `M25 ${185 + i} Q85 ${142 + i} 135 ${178 + i}L185 ${178 + i}L205 ${142 + i}L225 ${209 + i}L251 ${45 + i * 2}L283 ${274 - i}L311 ${164 + i}Q343 ${135 + i} 379 ${179 + i}T575 ${180 + i}`
                    : `M28 ${238 + i}C131 ${249 - i * 3} 134 ${60 + i * 7} 228 ${170 + i * 2} S348 ${285 - i * 4} 440 ${127 + i * 2} Q506 ${35 + i * 2} 575 ${88 + i}`
              }
              fill="none"
              stroke={paint}
              style={{ strokeWidth: 1.2 }}
              opacity=".7"
            />
          ))}
          {motif === 'pulse' ? (
            disc(413, 99, 45, HeartPulse)
          ) : motif === 'tracking' ? (
            [0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${135 + i * 165} ${175 - i * 17})`}>
                <circle r="63" fill="#131535" stroke={a} />
                <Frame x={-53} y={-53} size={106} frame={14 + i * 2} />
              </g>
            ))
          ) : (
            <>
              <path d="M434 48v254" stroke={b} strokeDasharray="5 6" />
              <circle cx="434" cy={motif === 'drift' ? 215 : 159} r="9" fill="#fff" stroke={a} />
            </>
          )}
        </>
      );
    case 'trust':
    case 'research':
      return (
        <>
          {lines.map((i) => (
            <ellipse
              key={i}
              rx="168"
              ry={52 + i * 1.7}
              cx="300"
              cy="175"
              fill="none"
              opacity=".68"
              stroke={paint}
              transform={`rotate(${i * 5} 300 175)`}
              style={{ strokeWidth: 1.35 }}
            />
          ))}
          {motif === 'trust' ? (
            disc(300, 175, 64, ShieldCheck)
          ) : (
            <Frame x={213} y={88} size={174} plane="orbit" frame={16} />
          )}
        </>
      );
    case 'dicom':
    case 'oversight':
      return (
        <>
          {lines.map((i) => (
            <path
              key={i}
              d={`M121 ${112 + i * 4} C${307 + i * 2} ${i * 5 - 88} ${273 - i} ${468 - i * 6} 479 ${228 - i * 3}`}
              stroke={paint}
              fill="none"
              opacity=".64"
              style={{ strokeWidth: 1 }}
            />
          ))}
          {disc(142, 175, 61, motif === 'dicom' ? FileText : Layers)}
          {disc(458, 175, 61, motif === 'dicom' ? Database : UserRoundCheck)}
        </>
      );
  }
}

export function Artwork({ motif, alt }: { motif: Motif; alt?: string }) {
  const key = useId().replaceAll(':', '');
  const [base, glow, a, b] = themes[motif];
  return (
    <figure
      className="photo illustration"
      style={{ background: `radial-gradient(ellipse at 65% 90%, ${glow}, ${base} 86%)` }}
      role={alt ? 'img' : undefined}
      aria-label={alt}
      aria-hidden={!alt}
    >
      <svg viewBox="0 0 600 350" width="600" height="350" aria-hidden="true">
        <defs>
          <linearGradient id={key + 'line'} x1="0" x2="1" y1="0" y2="1">
            <stop stopColor={a} />
            <stop offset=".5" stopColor={b} />
            <stop offset="1" stopColor={a} />
          </linearGradient>
          <radialGradient id={key + 'heat'}>
            <stop stopColor="#ff264f" />
            <stop offset=".32" stopColor="#ffb235" />
            <stop offset=".52" stopColor="#fff06a" />
            <stop offset=".75" stopColor="#8543ff" stopOpacity=".74" />
            <stop offset="1" stopColor="#4067ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M31 50V31h19m500 0h19v19M31 300v19h19m500 0h19v-19"
          fill="none"
          stroke={a}
          opacity=".6"
        />
        <Signal
          motif={motif}
          paint={'url(#' + key + 'line)'}
          heat={'url(#' + key + 'heat)'}
          a={a}
          b={b}
        />
      </svg>
    </figure>
  );
}
