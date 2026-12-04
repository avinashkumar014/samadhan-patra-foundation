import { Link } from 'react-router-dom'
import { Globe, Camera, BriefcaseBusiness, ArrowUpRight } from 'lucide-react'
import { focusAreas } from '../data/content'
import foundationLogo from '../assets/foundation-logo-circle.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand--footer" to="/"><img className="brand-logo" src={foundationLogo} alt="" /><span className="brand-copy"><strong>SAMADHAN PATRA</strong><small>FOUNDATION</small></span></Link>
          <p>A Section 8 nonprofit organization committed to education, sustainable development and community empowerment.</p>
          <div className="socials"><a href="#facebook" aria-label="Facebook"><Globe /></a><a href="#instagram" aria-label="Instagram"><Camera /></a><a href="#linkedin" aria-label="LinkedIn"><BriefcaseBusiness /></a></div>
        </div>
        <div><h3>Explore</h3><Link to="/about">About Us</Link><Link to="/focus-areas">Focus Areas</Link><Link to="/initiatives">Initiatives</Link><Link to="/get-involved">Get Involved</Link></div>
        <div><h3>Focus Areas</h3>{focusAreas.slice(0, 5).map(item => <Link key={item.slug} to={`/focus-areas#${item.slug}`}>{item.title}</Link>)}</div>
        <div><h3>Contact</h3><p>Email: <a href="mailto:racharya1964@gmail.com">racharya1964@gmail.com</a></p><p>Phone: <a href="tel:+919425929412">9425929412</a></p><p>Registered office: 317, New Nutan Nagar, Behind Government Nursery, Khargone Town Hall, Khargone, Madhya Pradesh – 451001</p><Link className="footer-contact" to="/contact">Send a message <ArrowUpRight size={15} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Samadhan Patra Foundation</span><span><a href="#privacy">Privacy Policy</a><a href="#terms">Terms &amp; Conditions</a></span></div>
    </footer>
  )
}
