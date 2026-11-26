import { useState } from 'react'

export default function FoodCard({ item, onAdd }) {
  const [saved, setSaved] = useState(false)
  return (
    <article className={`food-card ${!item.available ? 'is-unavailable' : ''}`}>
      <div className="food-photo-wrap">
        <img className="food-photo" src={item.image} alt={item.name} loading="lazy" />
        {item.popular && <span className="popular-tag">⭐ Campus favourite</span>}
        {!item.available && <span className="sold-out-tag">Back soon</span>}
        <button className={`save-button ${saved ? 'is-saved' : ''}`} onClick={() => setSaved(!saved)} aria-label={saved ? 'Remove from saved items' : 'Save item'}>
          {saved ? '♥' : '♡'}
        </button>
      </div>
      <div className="food-card-body">
        <div className="food-title-row"><h3>{item.name}</h3><span className="rating">★ {item.rating}</span></div>
        <p className="food-description">{item.description}</p>
        <div className="food-meta"><span>{item.diet === 'Veg' ? <i className="diet-dot veg" /> : <i className="diet-dot nonveg" />}{item.diet === 'Chicken' ? 'Chicken' : item.diet}</span><span>◷ {item.time} min</span></div>
        <div className="food-card-footer"><strong>₹{item.price}</strong><button className="add-button" onClick={() => onAdd(item)} disabled={!item.available}>{item.available ? '＋ Add' : 'Unavailable'}</button></div>
      </div>
    </article>
  )
}
