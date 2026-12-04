import { motion } from 'framer-motion'

export default function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="page-hero" style={{ '--hero-image': `url(${image})` }}>
      <div className="page-hero-overlay" />
      <motion.div className="page-hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </motion.div>
    </section>
  )
}
