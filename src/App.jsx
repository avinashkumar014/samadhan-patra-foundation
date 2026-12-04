import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

const Home=lazy(()=>import('./pages/Home'))
const About=lazy(()=>import('./pages/About'))
const FocusAreas=lazy(()=>import('./pages/FocusAreas'))
const Initiatives=lazy(()=>import('./pages/Initiatives'))
const GetInvolved=lazy(()=>import('./pages/GetInvolved'))
const Donate=lazy(()=>import('./pages/Donate'))
const Gallery=lazy(()=>import('./pages/Gallery'))
const Contact=lazy(()=>import('./pages/Contact'))
const NotFound=lazy(()=>import('./pages/NotFound'))

function Loader(){return <div className="page-loader" role="status"><span/><p>Loading</p></div>}

export default function App(){
  const location=useLocation()
  return <><ScrollToTop/><Navbar/><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.25}}><Suspense fallback={<Loader/>}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/focus-areas" element={<FocusAreas/>}/><Route path="/initiatives" element={<Initiatives/>}/><Route path="/get-involved" element={<GetInvolved/>}/><Route path="/donate" element={<Donate/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></motion.div></AnimatePresence><Footer/></>
}
