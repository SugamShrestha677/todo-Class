import React, { useEffect, useState } from 'react'
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
const InfoCard = ({prop}) => {
  const [Like, setLike] = useState(true);
  const [countLike, setCountLike] = useState(0);
  const handleLike=()=>{
    setLike(prev=>!prev)
    Like ? setCountLike(prev=>prev+1) : setCountLike(prev=>prev)
  }
  useEffect(()=>{
    console.log("first")
    setTimeout(()=>{
      console.log("Hello from useEffect")
      console.log("Confuse in useEftfect")
    },2000)
  },[Like])
  return (
    <div className='mt-10 text-center jus'>
        <h2>Course Information</h2>
        <ul>
            <li>Name: {prop.name}</li>
            <li>Duration (Hours): {prop.duration}</li>
        </ul>
        <button onClick={()=>{handleLike()}} className='cursor-pointer'>
          {Like ? <FaRegHeart/> : <FaHeart className='text-red-600'/>}
        </button>
        {countLike}
    </div>
  )
}

export default InfoCard