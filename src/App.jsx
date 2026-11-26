import { useMemo, useState } from 'react'
import FoodCard from './components/FoodCard.jsx'
import FilterPanel from './components/FilterPanel.jsx'
import { categories, menuItems } from './data/menu.js'

function Header({ cartCount, onCart }) {
  return <header className="site-header"><div className="header-inner">
    <a href="#home" className="brand" aria-label="CampusBite home"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></a>
    <nav className="main-nav" aria-label="Main navigation"><a className="nav-active" href="#home">Home</a><a href="#menu">Menu</a><a href="#menu">Today’s specials</a></nav>
    <div className="header-actions"><button className="orders-link" onClick={() => alert('Your orders will appear here when ordering is connected.')}>◷ <span>My orders</span></button><button className="cart-button" onClick={onCart} aria-label={`Open basket, ${cartCount} items`}><span className="cart-icon">▱</span><span className="cart-label">My basket</span>{cartCount > 0 && <b className="cart-count">{cartCount}</b>}</button><button className="avatar" aria-label="Student profile">S</button></div>
  </div></header>
}

function CartPanel({ cart, onClose, onAdd, onRemove }) {
  const entries = Object.values(cart)
  const total = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)
  return <div className="drawer-backdrop" onClick={onClose}><section className="cart-drawer" onClick={(event) => event.stopPropagation()} aria-label="Your basket">
    <div className="drawer-head"><div><span className="eyebrow">CAMPUSBITE</span><h2>Your basket <span>({entries.reduce((n, x) => n + x.quantity, 0)})</span></h2></div><button className="close-button" onClick={onClose} aria-label="Close basket">×</button></div>
    {!entries.length ? <div className="empty-cart"><span>🧺</span><h3>Your basket is taking a break</h3><p>Add a campus favourite and it’ll show up here.</p><button className="primary-button" onClick={onClose}>Explore the menu</button></div> : <>
      <div className="cart-lines">{entries.map(({ item, quantity }) => <div className="cart-line" key={item.id}><img src={item.image} alt=""/><div className="cart-line-info"><strong>{item.name}</strong><span>₹{item.price} each</span><div className="quantity-control"><button onClick={() => onRemove(item.id)}>−</button><b>{quantity}</b><button onClick={() => onAdd(item)}>＋</button></div></div><b className="line-price">₹{item.price * quantity}</b></div>)}</div>
      <div className="cart-total"><span>Sample total</span><strong>₹{total}</strong></div><p className="demo-note">Prototype preview. Ordering and payment are not connected yet.</p><button className="primary-button checkout-button" onClick={() => alert('Checkout will be added in a later project phase. No payment has been made.')}>Continue <span>→</span></button>
    </>}
  </section></div>
}

function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All items')
  const [diet, setDiet] = useState('')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [quickOnly, setQuickOnly] = useState(false)
  const [sort, setSort] = useState('popular')
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const hasFilters = Boolean(query || diet || availableOnly || quickOnly || activeCategory !== 'All items')
  const filteredItems = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = menuItems.filter((item) => {
      const searchable = [item.name, item.description, item.category, item.diet, item.cuisine, ...item.tags].join(' ').toLowerCase()
      const matchesSearch = !term || searchable.includes(term)
      const matchesCategory = activeCategory === 'All items' || item.category.toLowerCase() === activeCategory.toLowerCase() || item.tags.some((tag) => tag.toLowerCase() === activeCategory.toLowerCase())
      const matchesDiet = !diet || (diet === 'Non-Veg' ? item.diet === 'Chicken' : item.diet === diet)
      return matchesSearch && matchesCategory && matchesDiet && (!availableOnly || item.available) && (!quickOnly || item.time < 15)
    })
    return matches.sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : sort === 'quick' ? a.time - b.time : sort === 'rating' ? b.rating - a.rating : Number(b.popular) - Number(a.popular))
  }, [query, activeCategory, diet, availableOnly, quickOnly, sort])

  const addToCart = (item) => setCart((current) => ({ ...current, [item.id]: { item, quantity: (current[item.id]?.quantity || 0) + 1 } }))
  const removeFromCart = (id) => setCart((current) => { const next = { ...current }; if (next[id]?.quantity > 1) next[id] = { ...next[id], quantity: next[id].quantity - 1 }; else delete next[id]; return next })
  const cartCount = Object.values(cart).reduce((count, entry) => count + entry.quantity, 0)
  const resetFilters = () => { setQuery(''); setDiet(''); setAvailableOnly(false); setQuickOnly(false); setActiveCategory('All items') }

  return <>
    <Header cartCount={cartCount} onCart={() => setCartOpen(true)} />
    <main id="home">
      <section className="hero shell"><div className="hero-copy"><span className="hero-kicker"><i /> YOUR CAMPUS, YOUR CRAVINGS</span><h1>Good food.<br/><span>Great campus days.</span></h1><p>Your campus favourites, just a few clicks away.<br className="desktop-break"/> Freshly made, always close by.</p>
        <form className="search-box" onSubmit={(e) => { e.preventDefault(); document.getElementById('menu').scrollIntoView({ behavior: 'smooth' }) }}><span className="search-icon">⌕</span><input aria-label="Search the menu" placeholder="Search dosa, biryani, burger..." value={query} onChange={(e) => setQuery(e.target.value)}/><button type="submit">Find food <span>→</span></button></form>
        <div className="hero-trust"><span><b>✦</b> Fresh on campus</span><span><b>◷</b> Ready in minutes</span><span><b>♡</b> Made with care</span></div></div>
        <div className="hero-art"><div className="hero-image"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=90" alt="Fresh, colourful campus lunch"/><div className="image-caption"><span className="caption-icon">✦</span><span><b>A little joy, served fresh</b><small>Today’s campus picks</small></span></div></div><div className="floating-sticker sticker-one">made<br/>for your<br/><b>break ✿</b></div><div className="floating-sticker sticker-two">♡</div><span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✦</span></div>
      </section>

      <section className="category-section shell"><div className="section-heading"><div><span className="eyebrow">A LITTLE SOMETHING FOR EVERY MOOD</span><h2>What sounds good?</h2></div><button className="subtle-link" onClick={() => { setActiveCategory('All items'); document.getElementById('menu').scrollIntoView({ behavior: 'smooth' }) }}>See full menu <span>→</span></button></div>
        <div className="category-list">{categories.map((category) => <button key={category.name} onClick={() => { setActiveCategory(category.name); document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className={`category-tile ${activeCategory === category.name ? 'category-active' : ''}`}><span className={`category-emoji ${category.tone}`}>{category.emoji}</span><span>{category.name}</span><small>{category.name === 'All items' ? '25 picks' : `${menuItems.filter((item) => item.category === category.name || item.tags.some((tag) => tag.toLowerCase() === category.name.toLowerCase())).length} picks`}</small></button>)}</div>
      </section>

      <section className="menu-section shell" id="menu"><div className="section-heading menu-title"><div><span className="eyebrow">THE GOOD STUFF</span><h2>{activeCategory === 'All items' ? 'Popular on campus' : activeCategory}<span className="heading-period">.</span></h2><p>Little moments of delicious, made right here.</p></div><div className="sort-wrap"><label htmlFor="sort">Sort by</label><select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="popular">Popular</option><option value="rating">Top rated</option><option value="quick">Quickest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div></div>
        <div className="menu-layout"><div className={`filter-mobile-wrap ${mobileFiltersOpen ? 'mobile-filters-visible' : ''}`}><FilterPanel diet={diet} setDiet={setDiet} availableOnly={availableOnly} setAvailableOnly={setAvailableOnly} quickOnly={quickOnly} setQuickOnly={setQuickOnly} clearFilters={resetFilters} hasFilters={hasFilters}/></div>
          <div className="menu-content"><div className="menu-toolbar"><div className="quick-filters"><button className="quick-filter-active" onClick={resetFilters}>✦ For you</button><button onClick={() => setDiet(diet === 'Veg' ? '' : 'Veg')} className={diet === 'Veg' ? 'quick-filter-active' : ''}><i className="diet-dot veg"/> Veg</button><button onClick={() => setDiet(diet === 'Non-Veg' ? '' : 'Non-Veg')} className={diet === 'Non-Veg' ? 'quick-filter-active' : ''}><i className="diet-dot nonveg"/> Non-veg</button><button onClick={() => setQuickOnly(!quickOnly)} className={quickOnly ? 'quick-filter-active' : ''}>⚡ Quick bites</button></div><button className="mobile-filter-button" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}>☷ Filters {(diet || availableOnly || quickOnly) && <i />}</button><span className="result-count">{filteredItems.length} delicious picks</span></div>
            {query && <div className="search-result-note">Showing results for <strong>“{query}”</strong><button onClick={() => setQuery('')}>Clear</button></div>}
            {filteredItems.length ? <div className="food-grid">{filteredItems.map((item) => <FoodCard key={item.id} item={item} onAdd={addToCart}/>)}</div> : <div className="empty-results"><span>🥣</span><h3>No bites found just yet</h3><p>Try another search or clear a filter to see more campus favourites.</p><button className="primary-button" onClick={resetFilters}>Show me everything</button></div>}
            <p className="sample-menu-note">Sample menu and prices for the prototype · Item details are editable in <code>src/data/menu.js</code>.</p>
          </div>
        </div>
      </section>
      <section className="campus-note shell"><span className="note-flower">✿</span><div><span className="eyebrow">A NOTE FROM YOUR CAMPUS KITCHEN</span><h2>Good things are cooking.</h2><p>Thoughtfully made, close to class, and ready for your next little break.</p></div><span className="note-doodle">bon<br/>appétit!</span></section>
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><a href="#home" className="brand footer-brand"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></a><p>Made for the little breaks that make campus life.</p><span className="footer-copy">© 2026 CampusBite · Student homepage prototype</span></div></footer>
    {cartOpen && <CartPanel cart={cart} onClose={() => setCartOpen(false)} onAdd={addToCart} onRemove={removeFromCart}/>}
  </>
}

export default App
