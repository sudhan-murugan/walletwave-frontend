import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatDay } from '../utils/date.js'
import { formatMoney } from '../utils/money.js'

const wholeDollars = new Intl.NumberFormat('en-SG', {
  style: 'currency',
  currency: 'SGD',
  maximumFractionDigits: 0,
  notation: 'compact',
})

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const day = payload[0].payload
  return (
    <div className="tooltip">
      <strong>{formatMoney(day.total)}</strong>
      <span>{formatDay(day.date)}</span>
    </div>
  )
}

export default function SpendingChart({ spending }) {
  const spentDays = spending.days.filter((day) => Number(day.total) > 0)
  if (spentDays.length === 0) return <p>No money sent in the last 30 days.</p>

  // Number is fine here: it only sets bar heights. Displayed amounts use the
  // exact strings from the API.
  const data = spending.days.map((day) => ({ ...day, height: Number(day.total) }))

  return (
    <>
      <p className="amount">{formatMoney(spending.total)}</p>
      <div className="chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="date" tickFormatter={formatDay} tickLine={false} axisLine={false} minTickGap={24} tick={{ fill: '#4b5563', fontSize: 12 }} />
            <YAxis tickFormatter={(value) => wholeDollars.format(value)} tickLine={false} axisLine={false} width={48} tick={{ fill: '#4b5563', fontSize: 12 }} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: '#f0fdfa' }} />
            <Bar dataKey="height" fill="#0d9488" maxBarSize={24} radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <details>
        <summary>View as table</summary>
        <table>
          <thead>
            <tr><th scope="col">Day</th><th scope="col">Sent</th></tr>
          </thead>
          <tbody>
            {spentDays.map((day) => (
              <tr key={day.date}><td>{formatDay(day.date)}</td><td>{formatMoney(day.total)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  )
}
