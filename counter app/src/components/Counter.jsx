import React, { useState } from 'react'

const Counter = () => {
    const [nbr, setnbr]=useState(0)
    const increase=()=>{
        setnbr(nbr+1)
    }
    const decrease=()=>{
        setnbr(nbr-1)
    }
  return (
 <>
 <h1>Counter app </h1>
<p>{nbr}</p>
<div className="btn">
    <button id='btn1' onClick={increase}>+</button>
    <button id='btn2' onClick={decrease}>-</button>
</div>
 
 </>
  )
}

export default Counter
