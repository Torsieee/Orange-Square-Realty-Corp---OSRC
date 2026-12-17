import { useId } from 'react'

// Generic, original building silhouettes. Drawn here from basic shapes, so there is no copyright issue.
const buildings = [
  [0, 90, 150], [95, 70, 220], [170, 110, 120], [285, 80, 190], [370, 120, 260], [495, 70, 140],
  [570, 100, 200], [675, 85, 120], [765, 120, 240], [890, 75, 170], [970, 110, 130], [1085, 80, 210],
  [1170, 120, 150], [1295, 90, 250], [1390, 75, 140], [1470, 130, 190],
]

export default function Skyline({ color = '#1f4468', opacity = 0.1, className = '' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={`skyline-bg ${className}`} viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`w${id}`} width="16" height="22" patternUnits="userSpaceOnUse">
          <rect x="4" y="6" width="8" height="10" fill="#000" />
        </pattern>
        <mask id={`m${id}`}>
          {buildings.map(([x, w, h]) => <rect key={x} x={x} y={300 - h} width={w} height={h} fill="#fff" />)}
          {buildings.map(([x, w, h]) => <rect key={`w${x}`} x={x + 4} y={300 - h + 8} width={w - 8} height={h - 16} fill={`url(#w${id})`} />)}
        </mask>
      </defs>
      <rect width="1600" height="300" fill={color} opacity={opacity} mask={`url(#m${id})`} />
    </svg>
  )
}
