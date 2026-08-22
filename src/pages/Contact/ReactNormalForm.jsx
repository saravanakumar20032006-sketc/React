import React, { useState } from 'react'

const ReactNormalForm = () => {

    const [name, setName] = useState("");
    const [email,setEmail] = useState("");

    console.log(name, email);
    

  return (
    <div>
        <div className='flex flex-col gap-6 p-2'>
            <h1 className=' text-[38px] font-bold'> Login</h1>

            <div className=' flex flex-col gap-3'>
                <label htmlFor="text">Name:</label>
                <input 
                type="text" 
                name="name" 
                id="name" 
                placeholder='Enter your name....'
                className=' py-2 pl-2 rounded-lg border outline-none p-2'
                onChange={(prev) => {
                    console.log(prev.target.value);
                    setName(prev.target.value);
                    }}
                />
            </div>

            <div className='flex flex-col gap-3'>
                <label htmlFor="email">Email:</label>
                <input 
                type="text" 
                name="email" 
                id="email" 
                placeholder='Enter your email....'
                className=' py-2 pl-2 rounded-lg border outline-none p-2'
                onChange={(prev) => {
                    console.log(prev.target.value);
                    setEmail(prev.target.value);
                    
                }}
                />
                <div>
                    <button className=' bg-green-500 rounded-lg py-2 px-5 text-white'>Submit</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ReactNormalForm;