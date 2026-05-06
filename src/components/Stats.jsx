import { stats } from '../data/projects'

const Stats = () => {
  return (
    <section className="stats" aria-label="Resumen de la app">
      {stats.map((item) => (
        <article className="statCard" key={item.id}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </article>
      ))}
    </section>
  )
}

export default Stats
