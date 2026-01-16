import React, { useEffect, useState } from 'react'

const Progresh = ({bars}) => {
    const [progress,setProgress] = useState(0)

    useEffect(()=>{
        setTimeout(()=>{
            setProgress(bars)
        },250)
    },[bars])
  return ( 
    <div className='outer'>
      <div className='inner' 
      style={{
        // insted of using transform we can use width but good way is to use transform bcz if we use width the my browser repaint whole css again and again so may be get lagging in my performance
        //width : `${bars}%`,  
      color: bars < 5? 'black' : 'white' ,
      transform:`translateX(${progress - 100}%)`}}
      //for accessibitiy
      role='progreshbar'
      aria-valuemax="100"
      aria-valuenow={progress}
      aria-valuemin="0"
      >
        {progress}%
      </div>
    </div>
  )
}

export default Progresh
