import React from 'react'
import Progresh from './Components/Progresh'
import './App.css'

const App = () => {
  const bars = [0,10,5,30,50,70,90,100]
  return (
    <div>
      <h1>Progress Bar</h1>
      {/* <Progresh bars={5}/> */}
      {
        bars.map((item,index)=> {
          return <Progresh bars={item} key={index}/>
        })
      }
    </div>
  )
}

export default App
