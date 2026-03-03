import React from 'react'
import { ArrowRight } from 'lucide-react' 

const RightCardContent = (props) => {
  return (
   <div className='absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between'>
            <h2 className='bg-white text-xl font-bold h-10 w-10 rounded-full flex justify-center items-center'>{props.id+1}</h2>
            <div>
               <p className='text-white text-xl mb-14 leading-relaxed'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quos, vero.</p>
               <div className='flex justify-between'>
                   <button style={{backgroundColor:props.color}}className='text-white px-8 py-2 rounded-full font-medium'>{props.tag}</button>
                   <button style={{backgroundColor:props.color}}className=' text-white px-4 py-2 rounded-full font-semibold'><ArrowRight /></button>
               </div>
            </div>
         </div>
  )
}

export default RightCardContent
