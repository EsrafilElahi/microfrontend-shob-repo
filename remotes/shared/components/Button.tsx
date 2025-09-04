import React from 'react'

const Button = () => {
  return (
    <button className='cursor-pointer m-10 text-[#d0c] rounded-2xl p-2 bg-amber-400' onClick={() => console.log('clicked')}>Button click me</button>
  )
}

export default Button