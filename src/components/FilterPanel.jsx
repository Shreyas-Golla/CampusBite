const dietOptions = ['Veg', 'Non-Veg', 'Egg', 'Chicken']

export default function FilterPanel({ diet, setDiet, availableOnly, setAvailableOnly, quickOnly, setQuickOnly, clearFilters, hasFilters }) {
  const toggleDiet = (option) => setDiet(diet === option ? '' : option)
  return (
    <aside className="filter-panel" aria-label="Menu filters">
      <div className="filter-heading"><div><span className="eyebrow">MAKE IT YOURS</span><h2>Filters</h2></div><button className="text-button" onClick={clearFilters} disabled={!hasFilters}>Clear all</button></div>
      <div className="filter-group"><h3>Food preference</h3><div className="filter-options">
        {dietOptions.map((option) => <button key={option} className={`filter-chip ${diet === option ? 'selected' : ''}`} onClick={() => toggleDiet(option)}><i className={`diet-dot ${option === 'Veg' ? 'veg' : 'nonveg'}`} />{option}</button>)}
      </div></div>
      <div className="filter-divider" />
      <div className="filter-group"><h3>Availability</h3><button className={`toggle-row ${availableOnly ? 'checked' : ''}`} onClick={() => setAvailableOnly(!availableOnly)}><span>Available now</span><span className="toggle"><i /></span></button></div>
      <div className="filter-divider" />
      <div className="filter-group"><h3>Ready in</h3><button className={`toggle-row ${quickOnly ? 'checked' : ''}`} onClick={() => setQuickOnly(!quickOnly)}><span>Under 15 minutes</span><span className="toggle"><i /></span></button></div>
      <div className="filter-note"><span>✳</span><p>Made fresh on campus, just for you.</p></div>
    </aside>
  )
}
