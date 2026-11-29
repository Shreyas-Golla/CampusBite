import { useEffect, useState } from 'react'
import { menuItems } from '../data/menu.js'

const featuredItems = menuItems.filter((item) => item.popular).slice(0, 5)

export default function LandingPage({ onStudentEntry }) {
  const [slide, setSlide] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % featuredItems.length), 4500)
    return () => window.clearInterval(timer)
  }, [])
  const featured = featuredItems[slide]

  return <main className="landing-page">
    <header className="landing-header"><a href="#welcome" className="brand" aria-label="CampusBite home"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></a><nav aria-label="Main navigation"><a href="#how-it-works">How it works</a><button onClick={onStudentEntry}>Student Page</button></nav><button className="landing-signin" onClick={onStudentEntry}>Sign in <span>→</span></button></header>
    <section className="landing-hero" id="welcome"><div className="landing-hero-copy"><span className="hero-kicker"><i/> MADE FOR YOUR CAMPUS</span><h1>Your next good<br/>meal is <span>closer.</span></h1><p>Find the good stuff between classes. Fresh campus meals, easy ordering, and a little more time for your day.</p><div className="landing-actions"><button className="primary-button" onClick={onStudentEntry}>Sign in to explore the menu <span>→</span></button><button className="landing-secondary" onClick={onStudentEntry}>Student sign in</button></div><div className="landing-points"><span><b>✦</b> Made on campus</span><span><b>◷</b> Easy pickup</span><span><b>♡</b> Made with care</span></div></div><div className="landing-visual landing-slideshow" aria-roledescription="carousel" aria-label="Featured campus menu items"><img key={featured.id} src={featured.image} alt={featured.name}/><div className="landing-photo-tag"><span>✿</span><div><strong>{featured.name} <span className="slide-rating">★ {featured.rating}</span></strong><small>{featured.description}</small></div><b className="slide-price">₹{featured.price}</b></div><div className="landing-badge">ON THE<br/><b>MENU TODAY</b> ✦</div><div className="slide-controls"><button onClick={() => setSlide((current) => (current - 1 + featuredItems.length) % featuredItems.length)} aria-label="Previous menu item">‹</button><div>{featuredItems.map((item, index) => <button key={item.id} className={index === slide ? 'slide-dot active' : 'slide-dot'} onClick={() => setSlide(index)} aria-label={`Show ${item.name}`} aria-current={index === slide ? 'true' : undefined}/>)}</div><button onClick={() => setSlide((current) => (current + 1) % featuredItems.length)} aria-label="Next menu item">›</button></div></div></section>
    <section className="landing-steps" id="how-it-works"><div className="landing-step-heading"><span className="eyebrow">YOUR CAMPUS, YOUR CRAVINGS</span><h2>A little easier, from the first bite.</h2></div><div className="landing-step-grid"><article><span>01</span><div className="landing-step-icon">⌕</div><h3>Find your favourite</h3><p>Browse the campus menu and pick what sounds good.</p></article><article><span>02</span><div className="landing-step-icon">▱</div><h3>Order in a few taps</h3><p>Build your basket and send your order to the kitchen.</p></article><article><span>03</span><div className="landing-step-icon">✦</div><h3>Pick up, dig in</h3><p>Keep an eye on your order and collect it when it’s ready.</p></article></div></section>
    <section className="landing-cta"><span className="note-flower">✿</span><div><span className="eyebrow">HUNGRY YET?</span><h2>Your student menu is waiting.</h2></div><button onClick={onStudentEntry}>Student Page <span>→</span></button></section>
    <footer className="landing-footer"><a href="#welcome" className="brand footer-brand"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></a><p>Made for the little breaks that make campus life.</p><span>© 2026 CampusBite</span></footer>
  </main>
}
