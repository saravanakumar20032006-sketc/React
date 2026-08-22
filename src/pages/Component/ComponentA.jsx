import React, { useState } from 'react'
import ComponentB from './ComponentB';

const ComponentA = () => {
    const [name, setName] = useState("Ram");
  return (
    <div>
         <div>ComponentA {name}</div>
         <ComponentB setName= {setName} />
    </div>
   
  )
}

export default ComponentA