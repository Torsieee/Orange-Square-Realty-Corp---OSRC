import { UserRound } from 'lucide-react'
import { useContent } from '../lib/ContentContext.jsx'
import PageBanner from '../components/PageBanner.jsx'

export default function Team() {
  const { content: c } = useContent()
  return (
    <>
      <PageBanner title="Meet the team" text="The people behind every home we help you find." />
      <section className="section">
        <div className="wrap team-grid">
          {c.team.map((m, i) => (
            <article className="member" key={`${m.name}-${i}`}>
              <div className="member-photo">
                {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : <UserRound size={90} strokeWidth={1.1} aria-hidden="true" />}
              </div>
              <h2>{m.name}</h2>
              <p className="member-role">{m.role}</p>
              <p>{m.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
