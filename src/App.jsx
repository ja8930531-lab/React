import { useState } from 'react'

function App() {
  //STATE
  const [count, setCount] = useState(0);

  //EVENT HANDLER
  const handleClick = () => {
    setCount(count + 1)
  }

  const handleSubClick = () => {
    setCount(count - 1)
  }

  return (
    <div>
      <h1>Counter App</h1>
      <p>{count}</p>
      <button onClick={handleClick}>Add</button>
      <button onClick={handleSubClick}>Sub</button>
    </div>
  )
}

export default App;
