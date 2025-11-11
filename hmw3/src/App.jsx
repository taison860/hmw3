import React from 'react'
import useCounterStore from './useCount'

const App = () => {

    const {count, increase, decrease, increaseBy5, decreaseBy5, reset} = useCounterStore();

  return (
    <div>
        <h2>{count}</h2>
            <button onClick={increaseBy5}>+5</button>
            <button onClick={decreaseBy5}>-5</button>
            <button onClick={increase}>+1</button>
            <button onClick={decrease}>-1</button>
            <button onClick={reset}>reset</button>
    </div>
  )
}

export default App