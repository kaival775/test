import { useState } from 'react'
import { featured } from './data.js'
import Hero from './Hero.jsx'
import Row from './Row.jsx'
import Navbar from './Navbar.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="content">
          <Row title="Trending Now" items={['trend1', 'trend2', 'trend3', 'trend4', 'trend5', 'trend6', 'trend6', 'trend7', 'trend8', 'trend9']} />
          <Row title="Popular on Netflix" items={['pop1', 'pop2', 'pop3', 'pop4', 'pop5', 'pop5', 'pop6', 'pop7', 'pop7', 'pop8']} />
          <Row title="New Releases" items={['new1', 'new2', 'new3', 'new4', 'new4', 'new5', 'new6', 'new7', 'new8', 'new9']} />
          <Row title="Only on Netflix" items={['orig1', 'orig2', 'orig3', 'orig4', 'orig5', 'orig6', 'orig6', 'orig7', 'orig8', 'orig9']} />
          <Row title="Watch It Again" items={['again1', 'again2', 'again3', 'again4', 'again5', 'again6', 'again7', 'again8', 'again9', 'again10']} />
        </div>
      </main>
    </div>
  )
}

export default App