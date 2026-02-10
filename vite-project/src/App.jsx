import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import MainContent from './ReactFacts_Projects/MainContent'
import Header from './ReactFacts_Projects/Header'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='container'>
        <Header/>
        <MainContent />
      </div>
    </>
  )
}

export default App
