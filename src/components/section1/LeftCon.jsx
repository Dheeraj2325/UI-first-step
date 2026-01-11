import React from 'react'
import HeroText from './HeroText'
import Arrow from './Arrow'

const LeftCon = () => {
  return (
    <div className='h-full w-1/4 ml-10 bg-white text-black p-6 flex flex-col justify-between'>
    
     <HeroText/>

      <Arrow />
     
    </div>
  )
}

export default LeftCon
