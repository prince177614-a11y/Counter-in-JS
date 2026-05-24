import React, {useState} from 'react'

const Counter = () => {
const [state , setState] = useState(0);
return (
 <div className='main'>
   <div className="count">
    <h1>This Counter Is {state}.</h1>
    <button onClick={() => {setState(state + 1)}}>Increase</button>
   </div>
      
 </div>
  )
}

export default Counter