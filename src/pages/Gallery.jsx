import { useState } from 'react'
import { X } from 'lucide-react'
import PageHero from '../components/PageHero'
import AnimatedSection from '../components/AnimatedSection'
import { galleryItems } from '../data/content'

export default function Gallery() {
  const [filter,setFilter]=useState('All')
  const [selected,setSelected]=useState(null)
  const categories=['All',...new Set(galleryItems.map(x=>x.category))]
  const items=filter==='All'?galleryItems:galleryItems.filter(x=>x.category===filter)
  return (
    <main><PageHero eyebrow="Gallery" title="Stories seen through community" description="A curated visual perspective on education, environment, agriculture and shared social life." image="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1800&q=85" />
      <section className="section"><div className="container"><div className="filter-bar" role="tablist">{categories.map(category=><button type="button" role="tab" aria-selected={filter===category} className={filter===category?'active':''} onClick={()=>setFilter(category)} key={category}>{category}</button>)}</div>
      <AnimatedSection><div className="gallery-grid">{items.map((item,i)=><button type="button" className={`gallery-item gallery-item--${(i%5)+1}`} onClick={()=>setSelected(item)} key={item.src} aria-label={`View ${item.alt}`}><img src={item.src} alt={item.alt} loading="lazy" /><span>{item.category}</span></button>)}</div></AnimatedSection></div></section>
      {selected&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={()=>setSelected(null)}><button type="button" aria-label="Close preview" onClick={()=>setSelected(null)}><X/></button><img src={selected.src} alt={selected.alt} onClick={e=>e.stopPropagation()} /></div>}
    </main>
  )
}
