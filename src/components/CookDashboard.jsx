import { useEffect, useState } from 'react'

const starterOrders = [
  { id: 'CB-1042', name: 'Aarav Mehta', pickup: '12:25 PM', placed: '2 min ago', items: [{ name: 'Paneer tikka wrap', qty: 1, note: 'No onions' }, { name: 'Mango lassi', qty: 1 }], total: 229, status: 'new' },
  { id: 'CB-1041', name: 'Diya Sharma', pickup: '12:30 PM', placed: '4 min ago', items: [{ name: 'Masala dosa', qty: 1 }, { name: 'Filter coffee', qty: 1 }], total: 185, status: 'preparing' },
  { id: 'CB-1040', name: 'Kabir Rao', pickup: '12:18 PM', placed: '8 min ago', items: [{ name: 'Veg biryani bowl', qty: 1 }], total: 160, status: 'ready' },
]

const statusLabel = { new: 'New order', preparing: 'Preparing', ready: 'Ready for pickup', declined: 'Declined' }

export default function CookDashboard({ onExit }) {
  const [orders, setOrders] = useState(starterOrders)
  const [tab, setTab] = useState('active')
  const [pendingAction, setPendingAction] = useState(null)
  const [undoActions, setUndoActions] = useState([])
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    if (!undoActions.length) return undefined
    const timer = window.setInterval(() => setNow(Date.now()), 500)
    return () => window.clearInterval(timer)
  }, [undoActions.length])
  useEffect(() => {
    setUndoActions((current) => current.filter((action) => action.expiresAt > now))
  }, [now])
  const activeOrders = orders.filter((order) => order.status !== 'declined')
  const visibleOrders = orders.filter((order) => tab === 'history' ? order.status === 'declined' : order.status !== 'declined')
  const requestAction = (id, status) => {
    const order = orders.find((entry) => entry.id === id)
    const action = status === 'preparing' ? 'accept' : status === 'declined' ? 'decline' : 'mark ready'
    setPendingAction({ id, status, previousStatus: order.status, action })
  }
  const confirmAction = () => {
    const pending = pendingAction
    if (!pending) return
    const actionTime = Date.now()
    setNow(actionTime)
    setOrders((current) => current.map((order) => order.id === pending.id ? { ...order, status: pending.status } : order))
    setUndoActions((current) => [...current, { ...pending, key: `${pending.id}-${actionTime}`, expiresAt: actionTime + 30000 }])
    setPendingAction(null)
  }
  const undoAction = (action) => {
    setOrders((current) => current.map((order) => order.id === action.id ? { ...order, status: action.previousStatus } : order))
    setUndoActions((current) => current.filter((entry) => entry.key !== action.key))
    if (action.previousStatus === 'new' || action.previousStatus === 'preparing') setTab('active')
  }

  return <main className="cook-app">
    <header className="cook-header"><a href="#cook" className="brand" aria-label="CampusBite Cook"><span className="brand-mark">b<span>·</span></span><span>campus<span className="brand-orange">bite</span><small>KITCHEN DASHBOARD</small></span></a><div className="cook-header-right"><span className="kitchen-open"><i/> Kitchen open</span><button className="cook-profile" aria-label="Cook profile">C</button><button className="cook-logout" onClick={onExit}>Sign out</button></div></header>
    <section className="cook-main">
      <div className="cook-welcome"><div><span className="eyebrow">FRIDAY · LUNCH SERVICE</span><h1>Good afternoon, Chef <span>✦</span></h1><p>Here’s what’s happening in your kitchen today.</p></div><div className="cook-time"><span>LIVE SERVICE</span><strong>12:14 <small>PM</small></strong></div></div>
      <div className="cook-stats"><article><span className="cook-stat-icon orange">▤</span><div><small>Orders today</small><strong>24</strong></div><span className="stat-trend">+6 this hour</span></article><article><span className="cook-stat-icon amber">◷</span><div><small>In the kitchen</small><strong>{orders.filter((o) => o.status === 'preparing').length}</strong></div><span className="stat-hint">Being prepared</span></article><article><span className="cook-stat-icon green">✓</span><div><small>Ready for pickup</small><strong>{orders.filter((o) => o.status === 'ready').length}</strong></div><span className="stat-hint">Awaiting collection</span></article><article><span className="cook-stat-icon lilac">₹</span><div><small>Today’s sales</small><strong>₹4,280</strong></div><span className="stat-hint">Across 24 orders</span></article></div>
      <div className="cook-columns"><section className="orders-panel"><div className="cook-panel-heading"><div><span className="eyebrow">YOUR KITCHEN, AT A GLANCE</span><h2>Orders <span>{activeOrders.length}</span></h2></div><div className="order-tabs"><button className={tab === 'active' ? 'tab-current' : ''} onClick={() => setTab('active')}>Active <b>{activeOrders.length}</b></button><button className={tab === 'history' ? 'tab-current' : ''} onClick={() => setTab('history')}>Declined</button></div></div>
        {undoActions.length > 0 && <div className="cook-undo-stack" aria-label="Recent order changes">{undoActions.map((action) => <div className="cook-undo-toast" role="status" key={action.key}><span className="undo-check">✓</span><span><strong>{action.id} {action.status === 'preparing' ? 'accepted' : action.status === 'declined' ? 'declined' : 'marked ready'}.</strong><small>Undo available for {Math.max(0, Math.ceil((action.expiresAt - now) / 1000))} sec</small></span><button onClick={() => undoAction(action)}>Undo</button></div>)}</div>}
        <div className="cook-order-list">{visibleOrders.length ? visibleOrders.map((order) => <article className={`cook-order order-${order.status}`} key={order.id}><div className="order-top"><div><strong>{order.id}</strong><span className={`order-status status-${order.status}`}>{order.status === 'new' && <i/>}{statusLabel[order.status]}</span></div><small>{order.placed}</small></div><div className="order-customer"><span className="customer-avatar">{order.name[0]}</span><div><strong>{order.name}</strong><small>Pickup at {order.pickup}</small></div><b>₹{order.total}</b></div><div className="order-items">{order.items.map((item) => <div key={item.name}><span><b>{item.qty}×</b> {item.name}</span>{item.note && <small>Note: {item.note}</small>}</div>)}</div>
          {order.status === 'new' ? <div className="order-actions"><button className="decline-order" onClick={() => requestAction(order.id, 'declined')}>Decline</button><button className="accept-order" onClick={() => requestAction(order.id, 'preparing')}>✓ Accept order</button></div> : order.status === 'preparing' ? <button className="advance-order" onClick={() => requestAction(order.id, 'ready')}>Mark ready for pickup <span>→</span></button> : order.status === 'ready' ? <div className="ready-message">✓ Ready for pickup</div> : <div className="declined-message">This order was declined.</div>}
        </article>) : <div className="cook-empty"><span>✦</span><h3>Nothing here right now</h3><p>Declined orders will appear here.</p></div>}</div>
      </section></div>
      <footer className="cook-footer">CampusBite Kitchen <span>·</span> Made for the people who make it delicious.</footer>
    </section>
    {pendingAction && <div className="cook-confirm-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPendingAction(null) }}><section className="cook-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="cook-confirm-title"><span className={`confirm-icon confirm-${pendingAction.status}`}>{pendingAction.status === 'declined' ? '×' : pendingAction.status === 'ready' ? '✓' : '↗'}</span><span className="eyebrow">ORDER ACTION</span><h2 id="cook-confirm-title">{pendingAction.status === 'preparing' ? 'Accept this order?' : pendingAction.status === 'declined' ? 'Decline this order?' : 'Mark this order ready?'}</h2><p>{pendingAction.status === 'preparing' ? `${pendingAction.id} will move into your kitchen queue.` : pendingAction.status === 'declined' ? `${pendingAction.id} will be declined and removed from active orders.` : `${pendingAction.id} will be shown as ready for pickup.`} You can undo this change for 30 seconds.</p><div className="confirm-order-ref">Order <strong>{pendingAction.id}</strong></div><div className="confirm-actions"><button className="confirm-cancel" onClick={() => setPendingAction(null)}>Go back</button><button className={`confirm-proceed proceed-${pendingAction.status}`} onClick={confirmAction}>{pendingAction.status === 'preparing' ? 'Yes, accept' : pendingAction.status === 'declined' ? 'Yes, decline' : 'Yes, mark ready'}</button></div></section></div>}
  </main>
}
