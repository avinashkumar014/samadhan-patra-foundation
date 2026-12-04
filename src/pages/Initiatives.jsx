import { useState } from 'react'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { initiatives } from '../data/content'
import { ArrowRight } from 'lucide-react'

export default function Initiatives() {
  const [filter,setFilter]=useState('All')
  const areas=['All',...new Set(initiatives.map(x=>x.area))]
  const items=filter==='All'?initiatives:initiatives.filter(x=>x.area===filter)
  return (
    <main><PageHero eyebrow="Our Initiatives" title="Ideas for shared progress" description="Initiative concepts proposed for community consideration. Status will be updated only when formally verified." image="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1800&q=85" />
      <section className="section"><div className="container"><div className="filter-bar" aria-label="Filter initiatives">{areas.map(area=><button type="button" className={filter===area?'active':''} onClick={()=>setFilter(area)} key={area}>{area}</button>)}</div>
      <div className="initiative-grid initiative-grid--full">{items.map((item,i)=><AnimatedSection key={item.title} delay={(i%3)*.06}><article className="initiative-card"><div><img src={item.image} alt={item.title} loading="lazy" /><span className="status-pill">Proposed</span></div><div className="initiative-copy"><small>{item.area}</small><h3>{item.title}</h3><p>{item.description}</p><span className="text-link">Learn More <ArrowRight size={16}/></span></div></article></AnimatedSection>)}</div></div></section>
    </main>
  )
}
