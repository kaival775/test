import { useRef } from 'react'
import { thumb } from './data.js'

function Row({ title, items }) {
  const ref = useRef(null)

  const scroll = (dir) => {
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.9, behavior: 'smooth' })
  }

  return (
    <div className="row">
      <h2>{title}</h2>
      <button className="slider-arrow left" onClick={() => scroll(-1)} aria-label="Scroll left">&#10094;</button>
      <div className="row-items" ref={ref}>
        {items.map((id, i) => (
          <div className="card" key={id} style={{ animationDelay: `${i * 60}ms` }}>
            <img src={thumb(id)} alt="" loading="lazy" />
            <div className="card-badge">{Math.floor(85 + (i % 15))}% Match</div>
          </div>
        ))}
      </div>
      <button className="slider-arrow right" onClick={() => scroll(1)} aria-label="Scroll right">&#10095;</button>
    </div>
  )
}

export default Row
