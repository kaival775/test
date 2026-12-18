import { featured } from './data.js'

function Hero() {
  return (
    <header className="hero">
      <img src={featured.backdrop} alt="" className="hero-backdrop" />
      <div className="hero-content">
        <h1>{featured.title}</h1>
        <div className="hero-meta">
          <span className="match">{featured.match}% Match</span>
          <span>{featured.year}</span>
          <span className="rating-pill">{featured.rating}</span>
          <span>{featured.seasons} Seasons</span>
        </div>
        <p className="hero-tagline">{featured.tagline}</p>
        <div className="hero-buttons">
          <button className="btn btn-play">&#9654; Play</button>
          <button className="btn btn-more">More Info</button>
        </div>
      </div>
    </header>
  )
}

export default Hero
