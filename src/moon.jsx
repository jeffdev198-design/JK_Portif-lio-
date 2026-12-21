// [x, y, raio] num espaço de 500x500. Aumente o raio para crateras maiores.
const craters = [
  [150, 170, 46], [330, 130, 30], [392, 262, 52], [236, 255, 26],
  [118, 335, 38], [272, 402, 46], [352, 382, 24], [205, 98, 22],
  [425, 150, 20], [312, 300, 15], [88, 240, 17], [200, 335, 14],
]

// Mares lunares (manchas escuras)
const maria = [
  { cx: 170, cy: 195, rx: 92, ry: 58, rot: -20 },
  { cx: 312, cy: 170, rx: 66, ry: 96, rot: 8 },
  { cx: 262, cy: 322, rx: 96, ry: 54, rot: 12 },
  { cx: 385, cy: 335, rx: 52, ry: 70, rot: -10 },
  { cx: 118, cy: 295, rx: 40, ry: 52, rot: 0 },
]

function Crater({ x, y, r, i }) {
  // A parte "iluminada" do fundo desloca-se para longe da luz,
  // deixando um crescente de sombra no lado voltado para ela.
  const shift = r * 0.3
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={`moon-c${i}`}>
        <circle r={r} />
      </clipPath>
      <g clipPath={`url(#moon-c${i})`}>
        <circle r={r} fill="#6a5d40" />
        <circle
          r={r}
          fill="#d6c593"
          style={{
            transform: `translate(calc(var(--dx) * ${-shift}px), calc(var(--dy) * ${-shift}px))`,
          }}
        />
      </g>
      <circle r={r} fill="none" stroke="#fff8d7" strokeOpacity=".35" strokeWidth={r * 0.07} />
    </g>
  )
}

export default function Moon() {
  return (
    <div className="planet" aria-hidden="true">
      <div className="moon-float">
        <svg viewBox="0 0 500 500" focusable="false">
          <defs>
            <clipPath id="moon-disc"><circle cx="250" cy="250" r="250" /></clipPath>
            <radialGradient id="moon-base" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#f2e6b8" />
              <stop offset="1" stopColor="#dcca90" />
            </radialGradient>
            <radialGradient id="moon-rays">
              <stop offset="0" stopColor="#fffbe6" stopOpacity=".65" />
              <stop offset="1" stopColor="#fffbe6" stopOpacity="0" />
            </radialGradient>
            <filter id="moon-soft"><feGaussianBlur stdDeviation="7" /></filter>
            <filter id="moon-grain" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" />
              <feColorMatrix values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .1  1.6 0 0 0 -.55" />
            </filter>
          </defs>

          <g clipPath="url(#moon-disc)">
            <rect width="500" height="500" fill="url(#moon-base)" />
            <g filter="url(#moon-soft)" fill="#8a7950" opacity=".55">
              {maria.map((m, i) => (
                <ellipse key={i} cx={m.cx} cy={m.cy} rx={m.rx} ry={m.ry} transform={`rotate(${m.rot} ${m.cx} ${m.cy})`} />
              ))}
            </g>
            <circle cx="272" cy="402" r="120" fill="url(#moon-rays)" />
            <rect width="500" height="500" filter="url(#moon-grain)" opacity=".35" />
            {craters.map(([x, y, r], i) => (
              <Crater key={i} x={x} y={y} r={r} i={i} />
            ))}
          </g>
        </svg>
        <div className="moon-shade" />
      </div>
    </div>
  )
}