import { useEffect, useState } from 'react'

const links = ['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List']

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={'navbar ' + (scrolled ? 'scrolled' : '')}>
      <div className="nav-left">
        <span className="logo">NETFLIX</span>
        <ul>
          {links.map((l, i) => (
            <li key={l} className={i === 0 ? 'active' : ''}><a href="#">{l}</a></li>
          ))}
        </ul>
      </div>
      <div className="nav-right">
        <span className="search-icon">&#128269;</span>
        <span className="bell">&#128276;</span>
        <div className="avatar">K</div>
      </div>
    </nav>
  )
}

export default Navbar
