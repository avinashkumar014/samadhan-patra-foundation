import { useState } from 'react'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { ShieldCheck, GraduationCap, Sprout, Leaf, Users, LockKeyhole, Landmark } from 'lucide-react'

export default function Donate() {
  const [amount,setAmount]=useState(2500)
  return (
    <main><PageHero eyebrow="Donate" title="Your contribution can change lives" description="Transparent support for a purpose-led, nonprofit social mission." image="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1800&q=85" />
      <section className="section"><div className="container donation-grid"><AnimatedSection><span className="eyebrow">Why support us</span><h2>Resources become opportunity when they serve people</h2><p>Donations are intended to support education, farmer awareness, environmental protection and community development in line with the Foundation's nonprofit objectives.</p><div className="donation-reasons">{[[GraduationCap,'Education support'],[Sprout,'Farmer welfare'],[Leaf,'Environmental protection'],[Users,'Community development']].map(([Icon,label])=><div key={label}><Icon/><span>{label}</span></div>)}</div></AnimatedSection>
        <AnimatedSection className="donation-panel" delay={.1}><div className="secure-heading"><LockKeyhole/><div><h3>Contribution amount</h3><p>Select an indicative amount</p></div></div><div className="amount-grid">{[1000,2500,5000,10000].map(value=><button type="button" className={amount===value?'active':''} onClick={()=>setAmount(value)} key={value}>₹{value.toLocaleString('en-IN')}</button>)}</div><label className="custom-amount">Custom amount<input type="number" min="1" value={amount} onChange={e=>setAmount(Number(e.target.value))} /></label><div className="payment-notice"><ShieldCheck/><p><strong>Payment gateway not connected</strong><br/>No payment can be processed from this demonstration. Display of verified banking or digital payment details should occur only after legal, banking and compliance requirements are confirmed.</p></div><button className="button button--green button--full" type="button" disabled>Continue securely</button></AnimatedSection>
      </div></section>
      <section className="section section--sage"><div className="container trust-row"><AnimatedSection><ShieldCheck/><h3>Responsible use</h3><p>Any support must align with the Foundation's approved objectives and governance.</p></AnimatedSection><AnimatedSection><Landmark/><h3>Official process</h3><p>Verified details and payment channels should be published only through authorized sources.</p></AnimatedSection><AnimatedSection><LockKeyhole/><h3>Digital-first compliance</h3><p>Payment acceptance should follow the organization's MOA and applicable regulations.</p></AnimatedSection></div></section>
    </main>
  )
}
