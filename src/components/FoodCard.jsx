export default function FoodCard({ item, onAdd, onWishlist, onFavorite, inWishlist, isFavorite }) {
  return (
    <article className={`food-card ${!item.available ? 'is-unavailable' : ''}`}>
      <div className="food-photo-wrap">
        <img className="food-photo" src={item.image} alt={item.name} loading="lazy" />
        {item.popular && <span className="popular-tag">⭐ Campus favourite</span>}
        {!item.available && <span className="sold-out-tag">Back soon</span>}
        <div className="food-save-actions"><button className={`save-button ${inWishlist ? 'is-saved' : ''}`} onClick={() => onWishlist(item)} aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'} title={inWishlist ? 'In your wishlist' : 'Add to wishlist'}>{inWishlist ? '♥' : '♡'}</button><button className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`} onClick={() => onFavorite(item)} aria-label={isFavorite ? 'Remove from favourites' : 'Add to favourites'} title={isFavorite ? 'In favourites' : 'Add to favourites'}>{isFavorite ? '★' : '☆'}</button></div>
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
