// 10-brick pyramid mark.
const BRICKS = [
  [55, 2, 30], [37, 23, 31], [72, 23, 31], [20, 44, 31], [55, 44, 31],
  [90, 44, 31], [4, 65, 31], [38, 65, 31], [72, 65, 31], [106, 65, 31],
]

export default function BrickLogo({ width = 28, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 140 84" aria-hidden="true">
      {BRICKS.map(([x, y, w]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height="16" rx="2" fill="currentColor" />
      ))}
    </svg>
  )
}
