const closingLevels = [
  1261, 1268, 1265, 1274, 1270, 1278, 1272, 1281, 1278, 1269,
  1275, 1284, 1280, 1288, 1283, 1291, 1287, 1281, 1290, 1296,
  1291, 1301, 1296, 1304, 1299, 1292, 1298, 1307, 1301, 1310,
]

const sampleCandles = closingLevels.map((close, index) => {
  const previousClose = closingLevels[index - 1] ?? close - 4
  const open = previousClose + ((index % 5) - 2) * 2
  const high = Math.max(open, close) + 4 + (index % 3)
  const low = Math.min(open, close) - 3 - (index % 4)
  const volume = 16 + ((index * 11) % 21) + (index % 4) * 3

  return { open, close, high, low, volume }
})

const plot = {
  left: 68,
  right: 624,
  top: 24,
  bottom: 238,
  min: 1235,
  max: 1325,
}

const priceY = (value) => plot.bottom - ((value - plot.min) / (plot.max - plot.min)) * (plot.bottom - plot.top)

function MarketChart() {
  const candleStep = (plot.right - plot.left) / (sampleCandles.length - 1)
  const volumeMaximum = Math.max(...sampleCandles.map(({ volume }) => volume))
  const gridValues = [1320, 1300, 1280, 1260, 1240]
  const timeLabels = [
    { x: plot.left, label: '09:30' },
    { x: 207, label: '11:00' },
    { x: 346, label: '12:30' },
    { x: 485, label: '14:00' },
    { x: plot.right, label: '15:30' },
  ]

  return (
    <div className="md-chart-stage">
      <svg
        className="md-market-chart"
        viewBox="0 0 650 410"
        role="img"
        aria-label="Large illustrative candlestick chart with fictional index values, time labels, and sample volume bars"
      >
        <g className="md-grid-lines" aria-hidden="true">
          {gridValues.map((value) => {
            const y = priceY(value)
            return (
              <g key={value}>
                <line x1={plot.left} x2={plot.right} y1={y} y2={y} />
                <text className="md-axis-label" x={plot.left - 10} y={y + 4} textAnchor="end">
                  {value.toLocaleString('en-US')}
                </text>
              </g>
            )
          })}
          {[plot.left, 207, 346, 485, plot.right].map((x) => (
            <line className="md-grid-vertical" key={x} x1={x} x2={x} y1={plot.top} y2={plot.bottom} />
          ))}
        </g>

        <g className="md-candles" aria-hidden="true">
          {sampleCandles.map(({ open, close, high, low }, index) => {
            const x = plot.left + candleStep * index
            const isUp = close >= open
            const bodyTop = priceY(Math.max(open, close))
            const bodyBottom = priceY(Math.min(open, close))

            return (
              <g
                className={isUp ? 'md-candle md-candle-up' : 'md-candle md-candle-down'}
                key={index}
                style={{ '--candle-delay': `${index * 14}ms` }}
              >
                <line x1={x} x2={x} y1={priceY(high)} y2={priceY(low)} />
                <rect
                  x={x - 5.2}
                  y={bodyTop}
                  width="10.4"
                  height={Math.max(4, bodyBottom - bodyTop)}
                  rx="2"
                />
              </g>
            )
          })}
        </g>

        <line className="md-volume-divider" x1={plot.left} x2={plot.right} y1="270" y2="270" />
        <text className="md-volume-label" x={plot.left} y="290">SAMPLE VOLUME</text>
        <text className="md-volume-unit" x={plot.right} y="290" textAnchor="end">ILLUSTRATIVE UNITS</text>

        <g className="md-volume-bars" aria-hidden="true">
          {sampleCandles.map(({ volume, open, close }, index) => {
            const x = plot.left + candleStep * index
            const height = 12 + (volume / volumeMaximum) * 42
            const isUp = close >= open

            return (
              <rect
                className={isUp ? 'md-volume-up' : 'md-volume-down'}
                key={index}
                style={{ '--volume-delay': `${index * 14}ms` }}
                x={x - 4.6}
                y={354 - height}
                width="9.2"
                height={height}
                rx="2"
              />
            )
          })}
        </g>

        <g className="md-time-labels">
          {timeLabels.map(({ x, label }) => (
            <text key={label} x={x} y="390" textAnchor="middle">{label}</text>
          ))}
        </g>
      </svg>
    </div>
  )
}

export default MarketChart
