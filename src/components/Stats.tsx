import { STATS } from '../content/profile'

export function Stats() {
  return (
    <dl className="stats">
      {STATS.map((s) => (
        <div key={s.label} className="stat reveal">
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}
