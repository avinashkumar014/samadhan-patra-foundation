import { useState } from 'react'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { UserPlus, BookOpen, Sprout, Landmark, Handshake, Building2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const ways = [
  [UserPlus,'Become a Volunteer','Contribute time and skills to community-led action.'],
  [BookOpen,'Support Education','Help expand access to learning and digital skills.'],
  [Sprout,'Environmental Activities','Participate in plantation and conservation awareness.'],
  [Landmark,'Support Rural Development','Strengthen inclusive opportunity in rural communities.'],
  [Handshake,'Become a Partner','Collaborate on a purpose-aligned initiative.'],
  [Building2,'Corporate Collaboration','Create responsible social impact through partnership.'],
]

export default function GetInvolved() {
  const [sent,setSent]=useState(false)
  const [errors,setErrors]=useState({})
  function submit(e){e.preventDefault();const data=new FormData(e.currentTarget);const next={};if(!data.get('name')?.trim())next.name='Please enter your full name';if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.get('email')||''))next.email='Enter a valid email address';if(!/^[+\d][\d\s-]{7,}$/.test(data.get('phone')||''))next.phone='Enter a valid phone number';if(!data.get('city')?.trim())next.city='Please enter your city';setErrors(next);if(!Object.keys(next).length){setSent(true);e.currentTarget.reset()}}
  return (
    <main><PageHero eyebrow="Get Involved" title="Bring your talent. Create lasting value." description="There are many ways to contribute—from volunteering and partnerships to environmental and educational action." image="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1800&q=85" />
      <section className="section"><div className="container"><div className="way-grid">{ways.map(([Icon,title,text],i)=><AnimatedSection key={title} delay={(i%3)*.06}><article className="way-card"><Icon /><h3>{title}</h3><p>{text}</p><Link to="#volunteer" aria-label={`Learn about ${title}`}><ArrowRight /></Link></article></AnimatedSection>)}</div></div></section>
      <section className="section section--sage" id="volunteer"><div className="container volunteer-grid"><AnimatedSection className="volunteer-copy"><span className="eyebrow">Volunteer with us</span><h2>Make your skills part of a larger story</h2><p>Tell us where you would like to contribute. Our team will use this expression of interest for future coordination; submission does not confirm a placement or commitment.</p></AnimatedSection>
        <AnimatedSection className="form-card" delay={.1}><h3>Volunteer registration</h3>{sent&&<div className="form-success" role="status">Thank you. Your expression of interest has been received in this browser demo.</div>}<form onSubmit={submit} noValidate>
          <div className="field"><label htmlFor="name">Full Name</label><input id="name" name="name" placeholder="Your full name" />{errors.name&&<small>{errors.name}</small>}</div>
          <div className="field-row"><div className="field"><label htmlFor="email">Email Address</label><input id="email" name="email" type="email" placeholder="you@example.com" />{errors.email&&<small>{errors.email}</small>}</div><div className="field"><label htmlFor="phone">Phone Number</label><input id="phone" name="phone" placeholder="+91 00000 00000" />{errors.phone&&<small>{errors.phone}</small>}</div></div>
          <div className="field-row"><div className="field"><label htmlFor="city">City</label><input id="city" name="city" placeholder="Your city" />{errors.city&&<small>{errors.city}</small>}</div><div className="field"><label htmlFor="interest">Area of Interest</label><select id="interest" name="interest"><option>Education & Skills</option><option>Environment</option><option>Community Welfare</option><option>Fundraising</option><option>Professional Partnership</option></select></div></div>
          <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" rows="4" placeholder="Share your interests and availability" /></div><button className="button button--green" type="submit">Submit Expression of Interest <ArrowRight size={17}/></button>
        </form></AnimatedSection>
      </div></section>
    </main>
  )
}
