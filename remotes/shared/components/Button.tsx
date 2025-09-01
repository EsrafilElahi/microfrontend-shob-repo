import React from 'react'

const Button = () => {
  return (
    <button className='cursor-pointer bg-red-400' style={{ background: 'red' }} onClick={() => console.log('clicked')}>Button click me</button>
  )
}

export default Button