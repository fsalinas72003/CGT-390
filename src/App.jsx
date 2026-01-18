import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './global.scss'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello World!</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Press Me!<br />{count}
        </button>
      </div>
      <p className="read-the-docs">
        This website was created using Vite and React
      </p>
    </>
  )
}

export default App
