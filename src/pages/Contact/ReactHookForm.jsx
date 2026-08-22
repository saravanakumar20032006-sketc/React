import React from 'react'
import {useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { data } from 'react-router-dom';

import { z } from 'zod';

const ReactHookForm = () => {
    
     const schema = z.object({
     name: z.string().min(4, { message: 'Required' }),
     email: z.email(),
    });

    const {
      register,
      handleSubmit,
       formState: { errors },
        } = useForm({
        resolver: zodResolver(schema),
        });

     const onSubmit = (data) => {
        console.log("Data", data);
        }

  return (
    <div>
        <form 
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col gap-6 p-2'
        >
            <h1 className=' text-[38px] font-bold'> Login</h1>

            <div className=' flex flex-col gap-3'>
                <label htmlFor="text">Name:</label>
                <input 
                type="text" 
                name="name" 
                id="name" 
                placeholder='Enter your name....'
                className=' py-2 pl-2 rounded-lg border outline-none p-2'
                {...register("name")}  //name: saro
                />
                {errors.name?.message && <p>{errors.name?.message}</p>}
            </div>

            <div className='flex flex-col gap-3'>
                <label htmlFor="email">Email:</label>
                <input 
                type="text" 
                name="email" 
                id="email" 
                placeholder='Enter your email....'
                className=' py-2 pl-2 rounded-lg border outline-none p-2'
                 {...register("email", {required: true,})}
                />
                {errors.email?.message && <p>{errors.email?.message}</p>}
                <div>
                    <button type="submit"  className=' bg-green-500 rounded-lg py-2 px-5 text-white'>Submit</button>
                </div>
            </div>
        </form>
    </div>
  )
}

export default ReactHookForm;