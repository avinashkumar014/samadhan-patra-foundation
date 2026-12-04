import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, Sprout, Leaf, Landmark, HeartHandshake, Users, Check } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { focusAreas, initiatives } from '../data/content'

const icons = { GraduationCap, Sprout, Leaf, Landmark, HeartHandshake, Users }

export default function Home() {
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 700], [0, 150])
  return (
    <main>
      <section className="home-hero">
        <motion.div className="home-hero-image" style={{ y: heroY }} />
        <div className="home-hero-overlay" />
        <motion.div className="home-hero-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <motion.span className="eyebrow eyebrow--light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>People. Purpose. Progress.</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>Building Hope. Creating Opportunities. <em>Transforming Lives.</em></motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>Samadhan Patra Foundation works towards a better tomorrow through education, sustainable development, farmer empowerment and community welfare.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <Link className="button button--gold" to="/about">Explore Our Mission <ArrowRight size={18} /></Link>
            <Link className="button button--outline-light" to="/get-involved">Get Involved</Link>
          </motion.div>
        </motion.div>
        <div className="hero-scroll"><span /> Scroll to explore</div>
      </section>

      <section className="section about-preview">
        <div className="container split">
          <AnimatedSection className="image-composition">
            <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=85" alt="Children in a community learning environment" />
            <div className="image-seal"><span>Section</span><strong>8</strong><span>Company</span></div>
          </AnimatedSection>
          <AnimatedSection className="copy-block" delay={0.12}>
            <span className="eyebrow">About the Foundation</span>
            <h2>A Foundation for a <em>Better Tomorrow</em></h2>
            <p>Samadhan Patra Foundation is a purpose-led nonprofit organization working to advance social welfare through education, sustainable livelihoods, environmental responsibility and inclusive community development.</p>
            <p>Our approach is grounded in dignity, participation and transparency—bringing people together to build lasting opportunity.</p>
            <Link className="text-link" to="/about">Read Our Story <ArrowRight size={17} /></Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <AnimatedSection className="section-heading section-heading--row"><div><span className="eyebrow">Where we work</span><h2>Our Focus Areas</h2></div><Link className="text-link" to="/focus-areas">View all focus areas <ArrowRight size={17} /></Link></AnimatedSection>
          <div className="focus-grid">{focusAreas.map((item, i) => { const Icon = icons[item.icon]; return (
            <AnimatedSection key={item.slug} delay={i * 0.06}>
              <Link className="focus-card" to={`/focus-areas#${item.slug}`}><div className="focus-card-image"><img src={item.image} alt="" loading="lazy" /><span><Icon /></span></div><div className="focus-card-body"><h3>{item.title}</h3><p>{item.description}</p><span className="card-link">Explore More <ArrowRight size={15} /></span></div></Link>
            </AnimatedSection>
          ) })}</div>
        </div>
      </section>

      <section className="section mission-section">
        <div className="container">
          <div className="mission-grid">
            <AnimatedSection className="mission-card"><span className="mission-number">01</span><span className="eyebrow">Our Mission</span><h2>Purpose that becomes action</h2><p>To empower individuals and communities through education, sustainable development, skill enhancement and social welfare initiatives.</p></AnimatedSection>
            <AnimatedSection className="vision-card" delay={0.12}><span className="mission-number">02</span><span className="eyebrow eyebrow--light">Our Vision</span><h2>A society where opportunity belongs to everyone</h2><p>To create an inclusive, educated, empowered and sustainable society where every individual has the opportunity to grow.</p></AnimatedSection>
          </div>
        </div>
      </section>

      <section className="impact-section">
        <div className="container">
          <AnimatedSection className="impact-heading"><span className="eyebrow eyebrow--light">Impact &amp; Social Commitment</span><h2>Measuring progress with purpose</h2></AnimatedSection>
          <div className="impact-grid">{['Education','Rural Development','Environmental Protection','Community Welfare'].map((label, i) => (
            <AnimatedSection className="impact-item" key={label} delay={i * 0.08}><strong>—</strong><span>{label}</span><small>Verified data to be published</small></AnimatedSection>
          ))}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AnimatedSection className="section-heading section-heading--row"><div><span className="eyebrow">Ideas for collective action</span><h2>Featured Initiatives</h2></div><Link className="text-link" to="/initiatives">Explore initiatives <ArrowRight size={17} /></Link></AnimatedSection>
          <div className="initiative-grid">{initiatives.slice(0, 3).map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.08}><article className="initiative-card"><div><img src={item.image} alt={item.title} loading="lazy" /><span className="status-pill">Proposed</span></div><div className="initiative-copy"><small>{item.area}</small><h3>{item.title}</h3><p>{item.description}</p><Link className="text-link" to="/initiatives">Explore Initiative <ArrowRight size={16} /></Link></div></article></AnimatedSection>
          ))}</div>
        </div>
      </section>

      <section className="cta-section"><div className="cta-pattern" /><AnimatedSection className="cta-copy"><span className="eyebrow eyebrow--light">Create change with us</span><h2>Together, We Can Make a <em>Difference.</em></h2><p>Your support, participation and commitment can help build a better future for communities.</p><div className="hero-actions"><Link className="button button--gold" to="/get-involved">Support Our Mission <ArrowRight size={18} /></Link><Link className="button button--outline-light" to="/contact">Contact Us</Link></div></AnimatedSection></section>
    </main>
  )
}
