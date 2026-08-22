import React, { useMemo, useState } from 'react'

const Expensive = () => {

    console.log("expensive calculation called");
    
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const ExpensiveCalculation = useMemo( () => {
        let total = 0;
        for ( let i = 0; i < 200000; i++ ) {
            total += count;
        }
        return total;
    }, []);

  return (
    <div>
        <div>
            <h1>count</h1>

        <button onClick={() => {
            setCount(count + 1);
        }}>Change the count</button>
        </div>
        <div>
            <input 
            type="text" 
            name="text" 
            id="text" 
            placeholder='text here...'
            onChange={(e) => {
                setText(e.target.value);
            }}/>
        </div>
        <div>
            <h1>Heavy Result: ${ExpensiveCalculation}</h1>
        </div>
    </div>
    
  )
}

export default Expensive;