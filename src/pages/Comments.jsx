import React, { useState } from 'react'

const Comments = () => {

    var [name, setName] = useState("");

    var [comment, setComment] = useState("");

    // console.log("Name", name, "Commenet", comment);

    const [user, setUser] = useState({
        name: "",
        comment: "",
    });

    const [userdata, setUserdata] = useState([]);

    // console.log("UserData", user);    
    
    

  return (
    <div>
        <div className='flex flex-col gap-5'> 
            <div className=' p-5 flex flex-col gap-3'>
                <label htmlFor="name">Name:</label>
                <input 
                className=' pl-2 py-2 rounded-lg border outline-none ' 
                placeholder='Enter your name...' 
                type="text" 
                name="name" 
                id="name" 
                onChange={(e) => {
                    // console.log(e.target.value);
                    // setName(e.target.value);

                    // setUser({name: e.target.value})   //Direct vallue
                    //CallBack Function...
                    setUser((prev) => {
                        return {...prev, name: e.target.value} 
                    })
                }}
                />
            </div>

            <div className=' p-5 flex flex-col gap-5'>
                <label htmlFor="comments">Comments:</label>
                <input  className=' pl-5 py-2 rounded-lg border outline-none' 
                placeholder='Enter your comments..' 
                type="text" 
                name="comments" 
                id="comments" 
                onChange={(e) => {
                    // console.log(e.target.value);
                    // setComment(e.target.value);
                    // setUser({comment: e.target.value});
                    setUser((prev) => {
                        return {...prev, comment: e.target.value}
                    })
                    
                }}
                />
            </div>

            <div>
                <button onClick={() => {
                    // console.log("User", user);
                    setUserdata((prev) => {
                        return [...prev, user]
                    })
                    
                }} 
                className=' py-2 px-3 rounded-lg bg-green-600  text-white
                 w-full'>Post</button>
            </div>
        </div>

        <div className=' grid grid-cols-6 p-5 gap-5'>
            {
                userdata.map((item, index) => {
                    return <div key={index} className=' shadow-2xl border p-3 rounded-lg'>
                        <h1>{item.name}</h1>
                        <p>{item.comment}</p>
                    </div>
                })
            }
        </div>

    </div>
  )
}

export default Comments