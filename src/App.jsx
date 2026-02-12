import React from 'react'
import Navbar from './Components/NavBar'
import Welcome from './Components/Welcome'
import InfoCard from './Components/InfoCard'
import Counter from './Components/Counter'
import Todo from './Components/Todo'

const App = () => {
  const courseInfo = [
    {name: "Mern Stack", duration: 120},
    {name: "React", duration: 80},
    {name:" Python", duration: 100},
    {name: "Django", duration: 90},
    {name:"JavaScript",duration:100}
  ]
  return (
    <div className='pb-2.5'>
      <Navbar/>
      <Welcome name="Daju"/>
      {/* <InfoCard/> */}
     { courseInfo.map((prop,index) => (
        <InfoCard key={index} prop={prop} />
      ))}
      <Counter/>
      <Todo/>
    </div>
  )
}

export default App