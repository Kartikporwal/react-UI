import React from 'react'
import {MoveUpRight} from 'lucide-react'

const LeftText = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between'>
      <div className='p-6'>
         <h1 className='mb-10 text-6xl font-bold leading-[1.1]'>Prospective <br /><span>customer</span> <br />Segmentation</h1>
         <p className='text-lg font-medium text-gray-600 w-[90%]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit magni autem ratione velit iste aliquid asperiores harum recusandae soluta ipsum!</p>
      </div>
      <div>
         <MoveUpRight size={40}/>
      </div>
    </div>
  )
}

export default LeftText
