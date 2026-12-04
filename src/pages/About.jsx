import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { HeartHandshake, ShieldCheck, Scale, Users, Leaf, Handshake } from 'lucide-react'

const values = [
  [ShieldCheck,'Integrity'],[Scale,'Transparency'],[Users,'Equality'],[HeartHandshake,'Empowerment'],[Leaf,'Sustainability'],[Handshake,'Community Development']
]

export default function About() {
  return (
    <main>
      <PageHero eyebrow="About Us" title="Purpose rooted in community" description="A transparent, human-centered Section 8 organization dedicated to inclusive social progress." image="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=85" />
      <section className="section"><div className="container split">
        <AnimatedSection className="copy-block"><span className="eyebrow">The Foundation</span><h2>Building possibility through <em>participation</em></h2><p>Samadhan Patra Foundation exists to respond to community needs with dignity and practical long-term solutions. It brings a nonprofit focus to education, livelihood awareness, environmental care and social welfare.</p><p>As a Section 8 company, the Foundation's work is shaped around social objectives rather than profit distribution.</p></AnimatedSection>
        <AnimatedSection className="image-composition image-composition--tall" delay={0.12}><img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85" alt="Children learning in a community setting" /></AnimatedSection>
      </div></section>
      <section className="section section--sage"><div className="container"><AnimatedSection className="section-heading"><span className="eyebrow">Our story</span><h2>Every meaningful journey begins with listening</h2></AnimatedSection><div className="story-grid"><AnimatedSection><p>Our story is being shaped by the communities we seek to serve and the values that guide our work. We are committed to an evidence-led approach and will share our journey as verifiable milestones become available.</p></AnimatedSection><AnimatedSection><p>Rather than defining progress through assumptions, we focus on clear goals, responsible engagement and meaningful partnerships.</p></AnimatedSection></div></div></section>
      <section className="section"><div className="container"><AnimatedSection className="section-heading section-heading--center"><span className="eyebrow">Our values</span><h2>Principles that guide every decision</h2></AnimatedSection><div className="values-grid">{values.map(([Icon,title],i)=><AnimatedSection className="value-card" key={title} delay={i*.05}><Icon /><h3>{title}</h3></AnimatedSection>)}</div></div></section>
      <section className="section section--dark"><div className="container objectives-grid"><AnimatedSection><span className="eyebrow eyebrow--light">Our objectives</span><h2>What we work towards</h2></AnimatedSection><AnimatedSection><ul className="objectives-list">{['Advance access to education and skill development','Support sustainable rural and agricultural awareness','Protect and responsibly manage natural resources','Promote women, children and community welfare','Build transparent partnerships for social impact'].map(x=><li key={x}>{x}</li>)}</ul></AnimatedSection></div></section>
      <section className="section"><div className="container"><AnimatedSection className="commitment-banner"><div><span className="eyebrow">Our commitment</span><h2>Accountable to communities and society</h2></div><p>We are committed to ethical conduct, clear communication and responsible stewardship of resources. Official governance and organizational details will be published and kept current.</p></AnimatedSection></div></section>
    </main>
  )
}
