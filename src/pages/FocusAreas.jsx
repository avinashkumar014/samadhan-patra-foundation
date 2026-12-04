import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { focusAreas } from '../data/content'

export default function FocusAreas() {
  return (
    <main><PageHero eyebrow="Our Focus Areas" title="Change begins close to people" description="Six connected pathways toward a more educated, resilient and empowered society." image="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1800&q=85" />
      <section className="section"><div className="container">{focusAreas.map((item,i)=><article className={`focus-detail ${i%2?'focus-detail--reverse':''}`} id={item.slug} key={item.slug}>
        <AnimatedSection className="focus-detail-image"><img src={item.image} alt={item.title} loading="lazy" /></AnimatedSection>
        <AnimatedSection className="focus-detail-copy" delay={.1}><span className="detail-number">0{i+1}</span><span className="eyebrow">Focus Area</span><h2>{item.title}</h2><p>{item.description}</p><h3>Main objectives</h3><ul>{item.objectives.map(x=><li key={x}>{x}</li>)}</ul><div className="benefit-box"><strong>Possible activities</strong><p>Awareness sessions, learning support, community outreach and collaborative capacity-building—subject to program planning and resources.</p></div></AnimatedSection>
      </article>)}</div></section>
    </main>
  )
}
