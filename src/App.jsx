import { useEffect, useMemo, useState } from 'react'
import FoodCard from './components/FoodCard.jsx'
import FilterPanel from './components/FilterPanel.jsx'
import { categories, menuItems } from './data/menu.js'
import LoginPage from './components/LoginPage.jsx'
import CookDashboard from './components/CookDashboard.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import LandingPage from './components/LandingPage.jsx'

function Header({ cartCount, onCart, onSignOut, onLanding, onOrders, collection, setCollection, wishlistCount, favoriteCount }) {
  return <header className="site-header"><div className="header-inner">
    <button className="brand brand-home-button" onClick={onLanding} aria-label="CampusBite homepage"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></button>
    <nav className="main-nav" aria-label="Student navigation"><button className="nav-active" onClick={() => { setCollection('all'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Student Page</button><a href="#menu">Menu</a><button className={collection === 'wishlist' ? 'nav-selected' : ''} onClick={() => setCollection(collection === 'wishlist' ? 'all' : 'wishlist')}>Wishlist{wishlistCount > 0 && <small>{wishlistCount}</small>}</button><button className={collection === 'favorites' ? 'nav-selected' : ''} onClick={() => setCollection(collection === 'favorites' ? 'all' : 'favorites')}>Favourites{favoriteCount > 0 && <small>{favoriteCount}</small>}</button></nav>
    <div className="header-actions"><button className="orders-link" onClick={onOrders}>◷ <span>My orders</span></button><button className="cart-button" onClick={onCart} aria-label={`Open basket, ${cartCount} items`}><span className="cart-icon">▱</span><span className="cart-label">My basket</span>{cartCount > 0 && <b className="cart-count">{cartCount}</b>}</button><span className="avatar" aria-label="Signed-in student">S</span><button className="student-signout" onClick={onSignOut}>Sign out</button></div>
  </div></header>
}

function CartPanel({ cart, onClose, onAdd, onRemove, onPlaceOrder }) {
  const entries = Object.values(cart)
  const total = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0)
  return <div className="drawer-backdrop" onClick={onClose}><section className="cart-drawer" onClick={(event) => event.stopPropagation()} aria-label="Your basket">
    <div className="drawer-head"><div><span className="eyebrow">CAMPUSBITE</span><h2>Your basket <span>({entries.reduce((n, x) => n + x.quantity, 0)})</span></h2></div><button className="close-button" onClick={onClose} aria-label="Close basket">×</button></div>
    {!entries.length ? <div className="empty-cart"><span>🧺</span><h3>Your basket is taking a break</h3><p>Add a campus favourite and it’ll show up here.</p><button className="primary-button" onClick={onClose}>Explore the menu</button></div> : <>
      <div className="cart-lines">{entries.map(({ item, quantity }) => <div className="cart-line" key={item.id}><img src={item.image} alt=""/><div className="cart-line-info"><strong>{item.name}</strong><span>₹{item.price} each</span><div className="quantity-control"><button onClick={() => onRemove(item.id)}>−</button><b>{quantity}</b><button onClick={() => onAdd(item)}>＋</button></div></div><b className="line-price">₹{item.price * quantity}</b></div>)}</div>
      <div className="cart-total"><span>Order total</span><strong>₹{total}</strong></div><p className="demo-note">Pay at pickup · You can cancel within 5 minutes after placing your order.</p><button className="primary-button checkout-button" onClick={onPlaceOrder}>Place order <span>→</span></button>
    </>}
  </section></div>
}

function OrdersPanel({ orders, now, onClose, onRequestCancel }) {
  return <div className="drawer-backdrop" onClick={onClose}><section className="cart-drawer orders-drawer" onClick={(event) => event.stopPropagation()} aria-label="My orders"><div className="drawer-head"><div><span className="eyebrow">STUDENT PAGE</span><h2>My orders <span>({orders.length})</span></h2></div><button className="close-button" onClick={onClose} aria-label="Close orders">×</button></div>{orders.length ? <div className="student-order-list">{orders.map((order) => { const seconds = Math.max(0, Math.ceil((order.cancelUntil - now) / 1000)); return <article className={`student-order-card student-order-${order.status}`} key={order.id}><div className="student-order-top"><strong>{order.id}</strong><span>{order.status === 'cancelled' ? 'Cancelled' : order.status === 'placed' ? 'Sent to kitchen' : order.status === 'preparing' ? 'Preparing' : order.status === 'ready' ? 'Ready for pickup' : 'Complete'}</span></div><p>{order.lines.map(({ item, quantity }) => `${quantity}× ${item.name}`).join(' · ')}</p><div className="student-order-bottom"><span>₹{order.total} · {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>{order.status === 'placed' && seconds > 0 && <button onClick={() => onRequestCancel(order)}>Cancel order <small>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</small></button>}</div>{order.status === 'placed' && seconds > 0 && <small className="cancel-window-note">Cancellation available for 5 minutes after ordering.</small>}</article> })}</div> : <div className="empty-cart"><span>🧾</span><h3>No orders yet</h3><p>Your orders will show here after you place one.</p><button className="primary-button" onClick={onClose}>Browse the menu</button></div>}</section></div>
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
  const [showLogin, setShowLogin] = useState(false)
  const [showStudentPage, setShowStudentPage] = useState(false)
  const [studentAuthenticated, setStudentAuthenticated] = useState(false)
  const [showCookDashboard, setShowCookDashboard] = useState(false)
  const [showAdminDashboard, setShowAdminDashboard] = useState(false)
  const [collection, setCollection] = useState('all')
  const [wishlist, setWishlist] = useState([])
  const [favorites, setFavorites] = useState([])
  const [orders, setOrders] = useState([])
  const [ordersOpen, setOrdersOpen] = useState(false)
  const [pendingCancel, setPendingCancel] = useState(null)
  const [now, setNow] = useState(Date.now())
  const [menu, setMenu] = useState(menuItems)

  useEffect(() => {
    if (!orders.some((order) => order.status === 'placed' && order.cancelUntil > now)) return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [orders, now])

  const hasFilters = Boolean(query || diet || availableOnly || quickOnly || activeCategory !== 'All items' || collection !== 'all')
  const filteredItems = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = menu.filter((item) => (collection === 'wishlist' ? wishlist.includes(item.id) : collection === 'favorites' ? favorites.includes(item.id) : true)).filter((item) => {
      const searchable = [item.name, item.description, item.category, item.diet, item.cuisine, ...item.tags].join(' ').toLowerCase()
      const matchesSearch = !term || searchable.includes(term)
      const matchesCategory = activeCategory === 'All items' || item.category.toLowerCase() === activeCategory.toLowerCase() || item.tags.some((tag) => tag.toLowerCase() === activeCategory.toLowerCase())
      const matchesDiet = !diet || (diet === 'Non-Veg' ? item.diet === 'Chicken' : item.diet === diet)
      return matchesSearch && matchesCategory && matchesDiet && (!availableOnly || item.available) && (!quickOnly || item.time < 15)
    })
    return matches.sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : sort === 'quick' ? a.time - b.time : sort === 'rating' ? b.rating - a.rating : Number(b.popular) - Number(a.popular))
  }, [menu, query, activeCategory, diet, availableOnly, quickOnly, sort, collection, wishlist, favorites])

  const addToCart = (item) => setCart((current) => ({ ...current, [item.id]: { item, quantity: (current[item.id]?.quantity || 0) + 1 } }))
  const removeFromCart = (id) => setCart((current) => { const next = { ...current }; if (next[id]?.quantity > 1) next[id] = { ...next[id], quantity: next[id].quantity - 1 }; else delete next[id]; return next })
  const cartCount = Object.values(cart).reduce((count, entry) => count + entry.quantity, 0)
  const resetFilters = () => { setQuery(''); setDiet(''); setAvailableOnly(false); setQuickOnly(false); setActiveCategory('All items') }
  const toggleCollectionItem = (setter, values, item) => setter(values.includes(item.id) ? values.filter((id) => id !== item.id) : [...values, item.id])
  const placeOrder = () => {
    const lines = Object.values(cart)
    if (!lines.length) return
    const createdAt = Date.now()
    const order = { id: `CB-${Math.floor(1000 + Math.random() * 9000)}`, lines, total: lines.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0), createdAt, cancelUntil: createdAt + 5 * 60 * 1000, status: 'placed' }
    setOrders((current) => [order, ...current])
    setNow(createdAt)
    setCart({})
    setCartOpen(false)
    setOrdersOpen(true)
  }
  const cancelOrder = () => {
    if (!pendingCancel || Date.now() > pendingCancel.cancelUntil) { setPendingCancel(null); return }
    setOrders((current) => current.map((order) => order.id === pendingCancel.id ? { ...order, status: 'cancelled' } : order))
    setPendingCancel(null)
  }
  const showCollection = (value) => { setCollection(value); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const enterStudentPage = () => { if (studentAuthenticated) setShowStudentPage(true); else setShowLogin(true) }
  const studentSignIn = () => { setStudentAuthenticated(true); setShowLogin(false); setShowStudentPage(true) }

  if (showCookDashboard) return <CookDashboard onExit={() => { setShowCookDashboard(false); setShowLogin(true) }} />
  if (showAdminDashboard) return <AdminDashboard menu={menu} onMenuChange={setMenu} onExit={() => { setShowAdminDashboard(false); setShowLogin(true) }} />
  if (showLogin) return <LoginPage onBack={() => setShowLogin(false)} onStudentDashboard={studentSignIn} onCookDashboard={() => { setShowLogin(false); setShowCookDashboard(true) }} onAdminDashboard={() => { setShowLogin(false); setShowAdminDashboard(true) }} />
  if (showStudentPage && !studentAuthenticated) return <LoginPage onBack={() => { setShowLogin(false); setShowStudentPage(false) }} onStudentDashboard={studentSignIn} onCookDashboard={() => { setShowLogin(false); setShowCookDashboard(true) }} onAdminDashboard={() => { setShowLogin(false); setShowAdminDashboard(true) }} />
  if (!showStudentPage) return <LandingPage onStudentEntry={enterStudentPage} />

  return <>
    <Header cartCount={cartCount} onCart={() => setCartOpen(true)} onSignOut={() => { setStudentAuthenticated(false); setShowStudentPage(false); setOrdersOpen(false); setCartOpen(false) }} onLanding={() => setShowStudentPage(false)} onOrders={() => setOrdersOpen(true)} collection={collection} setCollection={showCollection} wishlistCount={wishlist.length} favoriteCount={favorites.length} />
    <main id="home">
      <section className="hero shell"><div className="hero-copy"><span className="hero-kicker"><i /> STUDENT PAGE · YOUR CAMPUS MENU</span><h1>Good food.<br/><span>Great campus days.</span></h1><p>Your campus favourites, just a few clicks away.<br className="desktop-break"/> Freshly made, always close by.</p>
        <form className="search-box" onSubmit={(e) => { e.preventDefault(); document.getElementById('menu').scrollIntoView({ behavior: 'smooth' }) }}><span className="search-icon">⌕</span><input aria-label="Search the menu" placeholder="Search dosa, biryani, burger..." value={query} onChange={(e) => setQuery(e.target.value)}/><button type="submit">Find food <span>→</span></button></form>
        <div className="hero-trust"><span><b>✦</b> Fresh on campus</span><span><b>◷</b> Ready in minutes</span><span><b>♡</b> Made with care</span></div></div>
        <div className="hero-art"><div className="hero-image"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1100&q=90" alt="Fresh, colourful campus lunch"/><div className="image-caption"><span className="caption-icon">✦</span><span><b>A little joy, served fresh</b><small>Today’s campus picks</small></span></div></div><div className="floating-sticker sticker-one">made<br/>for your<br/><b>break ✿</b></div><div className="floating-sticker sticker-two">♡</div><span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✦</span></div>
      </section>

      <section className="category-section shell"><div className="section-heading"><div><span className="eyebrow">A LITTLE SOMETHING FOR EVERY MOOD</span><h2>What sounds good?</h2></div><button className="subtle-link" onClick={() => { setActiveCategory('All items'); showCollection('all') }}>See full menu <span>→</span></button></div>
        <div className="category-list">{categories.map((category) => <button key={category.name} onClick={() => { setActiveCategory(category.name); document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className={`category-tile ${activeCategory === category.name ? 'category-active' : ''}`}><span className={`category-emoji ${category.tone}`}>{category.emoji}</span><span>{category.name}</span><small>{category.name === 'All items' ? `${menu.length} picks` : `${menu.filter((item) => item.category === category.name || item.tags.some((tag) => tag.toLowerCase() === category.name.toLowerCase())).length} picks`}</small></button>)}</div>
      </section>

      <section className="menu-section shell" id="menu"><div className="section-heading menu-title"><div><span className="eyebrow">{collection === 'wishlist' ? 'SAVED FOR LATER' : collection === 'favorites' ? 'YOUR CAMPUS FAVOURITES' : 'THE GOOD STUFF'}</span><h2>{collection === 'wishlist' ? 'Your wishlist' : collection === 'favorites' ? 'Your favourites' : activeCategory === 'All items' ? 'Popular on campus' : activeCategory}<span className="heading-period">.</span></h2><p>{collection === 'wishlist' ? 'The bites you want to come back to.' : collection === 'favorites' ? 'Your go-to campus cravings, all together.' : 'Little moments of delicious, made right here.'}</p></div><div className="sort-wrap"><label htmlFor="sort">Sort by</label><select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="popular">Popular</option><option value="rating">Top rated</option><option value="quick">Quickest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div></div>
        <div className="menu-layout"><div className={`filter-mobile-wrap ${mobileFiltersOpen ? 'mobile-filters-visible' : ''}`}><FilterPanel diet={diet} setDiet={setDiet} availableOnly={availableOnly} setAvailableOnly={setAvailableOnly} quickOnly={quickOnly} setQuickOnly={setQuickOnly} clearFilters={resetFilters} hasFilters={hasFilters}/></div>
          <div className="menu-content"><div className="student-collection-tabs"><button className={collection === 'all' ? 'collection-tab-active' : ''} onClick={() => setCollection('all')}>All dishes</button><button className={collection === 'wishlist' ? 'collection-tab-active' : ''} onClick={() => setCollection('wishlist')}>♡ Wishlist <span>{wishlist.length}</span></button><button className={collection === 'favorites' ? 'collection-tab-active' : ''} onClick={() => setCollection('favorites')}>☆ Favourites <span>{favorites.length}</span></button></div><div className="menu-toolbar"><div className="quick-filters"><button className="quick-filter-active" onClick={resetFilters}>✦ For you</button><button onClick={() => setDiet(diet === 'Veg' ? '' : 'Veg')} className={diet === 'Veg' ? 'quick-filter-active' : ''}><i className="diet-dot veg"/> Veg</button><button onClick={() => setDiet(diet === 'Non-Veg' ? '' : 'Non-Veg')} className={diet === 'Non-Veg' ? 'quick-filter-active' : ''}><i className="diet-dot nonveg"/> Non-veg</button><button onClick={() => setQuickOnly(!quickOnly)} className={quickOnly ? 'quick-filter-active' : ''}>⚡ Quick bites</button></div><button className="mobile-filter-button" onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}>☷ Filters {(diet || availableOnly || quickOnly) && <i />}</button><span className="result-count">{filteredItems.length} delicious picks</span></div>
            {query && <div className="search-result-note">Showing results for <strong>“{query}”</strong><button onClick={() => setQuery('')}>Clear</button></div>}
            {filteredItems.length ? <div className="food-grid">{filteredItems.map((item) => <FoodCard key={item.id} item={item} onAdd={addToCart} onWishlist={(food) => toggleCollectionItem(setWishlist, wishlist, food)} onFavorite={(food) => toggleCollectionItem(setFavorites, favorites, food)} inWishlist={wishlist.includes(item.id)} isFavorite={favorites.includes(item.id)}/>)}</div> : <div className="empty-results"><span>{collection === 'wishlist' ? '♡' : collection === 'favorites' ? '☆' : '🥣'}</span><h3>{collection === 'wishlist' ? 'Your wishlist is empty' : collection === 'favorites' ? 'No favourites saved yet' : 'No bites found just yet'}</h3><p>{collection === 'all' ? 'Try another search or clear a filter to see more campus favourites.' : 'Add a dish using the heart or star on any menu card.'}</p><button className="primary-button" onClick={() => { setCollection('all'); resetFilters() }}>Explore the menu</button></div>}
            <p className="sample-menu-note">CampusBite menu · Updated by your campus manager.</p>
          </div>
        </div>
      </section>
      <section className="campus-note shell"><span className="note-flower">✿</span><div><span className="eyebrow">A NOTE FROM YOUR CAMPUS KITCHEN</span><h2>Good things are cooking.</h2><p>Thoughtfully made, close to class, and ready for your next little break.</p></div><span className="note-doodle">bon<br/>appétit!</span></section>
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><button onClick={() => setShowStudentPage(false)} className="brand footer-brand"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>GOOD FOOD. GREAT CAMPUS DAYS.</small></span></button><p>Made for the little breaks that make campus life.</p><span className="footer-copy">© 2026 CampusBite · Student Page</span></div></footer>
    {cartOpen && <CartPanel cart={cart} onClose={() => setCartOpen(false)} onAdd={addToCart} onRemove={removeFromCart} onPlaceOrder={placeOrder}/>}
    {ordersOpen && <OrdersPanel orders={orders} now={now} onClose={() => setOrdersOpen(false)} onRequestCancel={setPendingCancel}/>}
    {pendingCancel && <div className="cook-confirm-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingCancel(null) }}><section className="cook-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="cancel-order-title"><span className="confirm-icon confirm-declined">×</span><span className="eyebrow">MY ORDERS</span><h2 id="cancel-order-title">Cancel this order?</h2><p>Your order {pendingCancel.id} will be cancelled. You can’t undo this after the cancellation window closes.</p><div className="confirm-actions"><button className="confirm-cancel" onClick={() => setPendingCancel(null)}>Keep my order</button><button className="confirm-proceed proceed-declined" onClick={cancelOrder}>Yes, cancel</button></div></section></div>}
  </>
}

export default App
