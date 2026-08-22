import React, { useState } from 'react'

const Counter = () => {
    //local variable
    var value = 10;
    // Local state variable
    var [value, setValue] = useState(0);

    var [name, setName] =useState("Saravana");

    var [valid, setValid] = useState(true);

  return (
    <div>
       {/* //Number */}
        <div className=' p-5 flex flex-col gap-3'>
            <h1 className=' font-bold text-[30px]'>Counter</h1>
            <h1 className=' font-bold text-[30px]'>{value}</h1>
            <div className=' flex gap-5'>
                <button onClick={() => {
                    console.log("Clicked");
                    setValue(value - 1);
                    
                }} className=' py-2 px-6  rounded-lg bg-red-500 text-white'>
                    -
                    </button>
                <button onClick={() => {
                    console.log("Clicked");
                    setValue(value + 1);  //Rerender UI
                    // value = value + 1;
                    // console.log(value);
                    
                    
                }} className=' py-2 px-6 rounded-lg bg-green-600 text-white'>
                    +
                    </button>
            </div>
        </div>
        {/* //String */}
        <div className=' p-5 flex flex-col gap-3'>
            <h1 className=' text-[30px] font-bold'>String</h1>
            <h1 className=' text-[30px] font-bold'>{name}</h1>
            <button onClick={() => {
                setName("Saro");
            }} className=' py-2 px-5 rounded-lg bg-green-500 text-white '>
                Change
                </button>
        </div>
        {/* //Boolean */}
        <div className=' p-5 flex flex-col gap-3'>
            <h1 className=' text-[30px] font-bold'>Boolean</h1>
            <h1 className=' text-[30px] font-bold'>{valid ? "ON " : "OFF"}</h1>
            <button onClick={() => {
                setValid(!valid);
            }} className= {` py-2 px-5 rounded-lg ${ valid ? " bg-red-500" : " bg-green-500"}  text-white`}
            >
                {!valid ? "ON" : "OFF"}
                </button>
        </div>
    </div>
  )
}

export default Counter