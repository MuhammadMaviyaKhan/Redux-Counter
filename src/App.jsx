import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from './store.js'
import './App.css'

function App() {
  const count = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()

  const countState =
    count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero'

  return (
    <main className="card">
      <header className="card-header">
        <span className="badge">Redux Toolkit</span>
        <h1>Counter</h1>
        <p className="subtitle">Use the buttons below to change the value</p>
      </header>

      <div className={`count-display ${countState}`}>
        <span className="count" key={count}>
          {count}
        </span>
      </div>

      <div className="buttons">
        <button className="btn btn-dec" onClick={() => dispatch(decrement())}>
          <span className="btn-icon">−</span>
          Decrement
        </button>
        <button className="btn btn-reset" onClick={() => dispatch(reset())}>
          Reset
        </button>
        <button className="btn btn-inc" onClick={() => dispatch(increment())}>
          <span className="btn-icon">+</span>
          Increment
        </button>
      </div>
    </main>
  )
}

export default App
