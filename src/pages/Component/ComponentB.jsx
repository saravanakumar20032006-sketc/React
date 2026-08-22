import React from 'react'

const ComponentB = ( { setName} ) => {

  return (
    <div>ComponentB
        <div>
          <button onClick={() => {
            setName("Ramesh");
        }}>Change</button>
    </div>
        
    </div>
  )
}

export default ComponentB