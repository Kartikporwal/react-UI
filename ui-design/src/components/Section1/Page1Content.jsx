import React from 'react'
import LeftText from './LeftText'
import RightText from './RightText'

const Page1Content = (props) => {
  return (
    <div className='pb-16 pt-6 h-[90vh] flex gap-10 items-center px-18'>
        <LeftText />
        <RightText users={props.users}/>
    </div>
  )
}

export default Page1Content
