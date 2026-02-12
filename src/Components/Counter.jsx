import React, { useState } from 'react'

const Counter = () => {
    let [counter,setCounter] = useState(0);
    const increament = () => {
        // setCounter(prev=>prev+1)
        // setCounter(counter+1)
        // setCounter(++counter)
        // setCounter(counter ++)

    }
    const decreament = () => {
        setCounter(prev => prev-1)
    }
  return (
    <>
    <main className='flex items-center justify-center'>

        <div className=' px-10  bg-amber-300 rounded-lg pb-5'>
            <h1>Counter App</h1>
            <div className='mt-6 text-3xl font-bold'>
                {counter}
            </div>
            <div className="flex gap-5 mt-4">
                <button onClick={()=>{increament()}} className='px-3  py-1 bg-red-400 '>Increament</button>
            <button onClick={()=>{decreament()}} className='px-3  py-1 bg-red-400 '>Decreament</button>
            </div>
        </div>
    </main>
    </>
  )
}

export default Counter